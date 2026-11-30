import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import { ROLE_CARD } from '../server.ts';

const app = express();
app.use(express.json({ limit: '10mb' }));

const POSTIE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Direct conversational reply from Postie to the user in the chat.',
    },
    draft: {
      type: Type.OBJECT,
      description: 'Postcard metadata and content. Any field Postie does not know yet MUST be an empty string.',
      properties: {
        recipientName: { type: Type.STRING },
        senderName: { type: Type.STRING },
        place: { type: Type.STRING },
        occasion: { type: Type.STRING },
        mainFeeling: { type: Type.STRING },
        specificDetail: { type: Type.STRING },
        message: { type: Type.STRING },
        frontImagePrompt: { type: Type.STRING },
        frontImageAlt: { type: Type.STRING },
        stampPrompt: { type: Type.STRING },
      },
      required: [
        'recipientName',
        'senderName',
        'place',
        'occasion',
        'mainFeeling',
        'specificDetail',
        'message',
        'frontImagePrompt',
        'frontImageAlt',
        'stampPrompt',
      ],
    },
    sensitive: {
      type: Type.BOOLEAN,
      description: 'True if the topic is private or painful.',
    },
    readyToGenerate: {
      type: Type.BOOLEAN,
      description: 'True when the user approves the draft/visual ideas OR explicitly asks to generate, create, or draw the postcard image or stamp. When true, always include concise descriptions in draft.frontImagePrompt and draft.stampPrompt.',
    },
  },
  required: ['reply', 'draft', 'sensitive', 'readyToGenerate'],
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not configured.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeAndEncodeSvg(rawText: string, width: number, height: number): string | null {
  const cleaned = rawText
    .replace(/```(?:svg|xml|html)?/gi, '')
    .replace(/```/g, '')
    .trim();

  const svgMatch = cleaned.match(/<svg[\s\S]*?<\/svg>/i);
  if (!svgMatch) return null;

  let svg = svgMatch[0]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<text[\s\S]*?<\/text>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"(?:https?:|javascript:)[^"]*"|'(?:https?:|javascript:)[^']*')/gi, '');

  svg = svg.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bxmlns=/.test(nextAttrs)) nextAttrs += ' xmlns="http://www.w3.org/2000/svg"';
    if (!/\bviewBox=/i.test(nextAttrs)) nextAttrs += ` viewBox="0 0 ${width} ${height}"`;
    if (!/\bwidth=/.test(nextAttrs)) nextAttrs += ` width="${width}"`;
    if (!/\bheight=/.test(nextAttrs)) nextAttrs += ` height="${height}"`;
    return `<svg${nextAttrs}>`;
  });

  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf-8').toString('base64')}`;
}

function parseFriendlyError(err: any, fallback: string): string {
  const rawMsg = err?.message || fallback;
  let userFriendlyMsg = rawMsg;
  try {
    const jsonMatch = rawMsg.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedErr = JSON.parse(jsonMatch[0]);
      if (parsedErr.error?.message) userFriendlyMsg = parsedErr.error.message;
    }
  } catch {}
  if (
    userFriendlyMsg.includes('API key not valid') ||
    userFriendlyMsg.includes('ACCESS_TOKEN_TYPE_UNSUPPORTED') ||
    userFriendlyMsg.includes('PERMISSION_DENIED') ||
    rawMsg.includes('401')
  ) {
    userFriendlyMsg =
      'API key is invalid or unauthorized. Please configure a valid GEMINI_API_KEY in your environment settings.';
  }
  return userFriendlyMsg;
}

// Handler for /api/chat
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, context } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const ai = getGeminiClient();

    const dynamicContext = `
[CURRENT CONTEXT FROM USER INTERFACE]
Selected Natural Place: ${context?.selectedPlace || 'Not chosen yet'}
Selected Tone: ${context?.selectedTone || 'Warm'}
Selected Recipient Category: ${context?.selectedRecipientType || 'Family'}
Current Postcard Understanding: ${JSON.stringify(context?.understanding || {})}
Current Postcard Card Draft: ${JSON.stringify(context?.cardData || {})}
Did user edit fields manually in UI?: ${context?.userEditedSummary ? 'Yes, treat user edits as authoritative overrides.' : 'No'}
`;

    const contents = messages
      .filter((m: { isError?: boolean; content?: string }) => !m.isError && m.content)
      .map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let response: any = null;
    let lastErr: any = null;

    for (const modelName of modelsToTry) {
      try {
        const callPromise = ai.models.generateContent({
          model: modelName,
          contents: contents,
          config: {
            systemInstruction: ROLE_CARD + '\n' + dynamicContext,
            responseMimeType: 'application/json',
            responseSchema: POSTIE_RESPONSE_SCHEMA,
          },
        });

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`Model ${modelName} request timed out after 30 seconds`)), 30000)
        );

        response = (await Promise.race([callPromise, timeoutPromise])) as any;

        if (response && response.text) {
          break;
        }
      } catch (mErr: any) {
        lastErr = mErr;
        console.warn(`Model ${modelName} returned error:`, mErr?.message || mErr);
        const msg = String(mErr?.message || '');
        if (
          msg.includes('503') ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('high demand') ||
          msg.includes('429') ||
          msg.includes('404') ||
          msg.includes('NOT_FOUND') ||
          msg.includes('timed out')
        ) {
          continue;
        }
        throw mErr;
      }
    }

    if (!response && lastErr) {
      throw lastErr;
    }

    const responseText = response.text || '{}';
    const parsed = JSON.parse(responseText);
    return res.json(parsed);
  } catch (err: any) {
    console.error('API /api/chat error:', err);
    return res.status(500).json({ error: parseFriendlyError(err, 'Gemini API call failed.') });
  }
});

// Handler for /api/generate-image (Free-Tier Vector SVG Artwork)
app.post('/api/generate-image', async (req, res) => {
  try {
    const {
      prompt,
      aspectRatio = '4:3',
      type = 'front',
      place = 'American Wilderness',
      paletteHex = '#1d4332',
      paletteLabel = 'Forest green',
    } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const ai = getGeminiClient();
    const isStamp = type === 'stamp';
    const isPortrait = aspectRatio === '3:4';
    const width = isStamp ? (isPortrait ? 300 : 400) : 800;
    const height = isStamp ? (isPortrait ? 400 : 300) : 600;

    const svgSystemInstruction = isStamp
      ? `You are a master American commemorative stamp engraver creating crisp, museum-grade vector SVG illustrations.
Output ONLY raw valid <svg>...</svg> markup with viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg". No markdown fences, no commentary.
Rules:
- Style: Classic two-tone intaglio / woodcut commemorative stamp engraving using primary ink color ${paletteHex} (${paletteLabel}), lighter tonal tints/shades of ${paletteHex}, and warm cream paper #f7f3e8.
- Composition: Frame a single bold, iconic nature vignette centered vertically between y=${Math.round(height * 0.16)} and y=${Math.round(height * 0.84)}.
- Add an inner double-line ornamental border frame and subtle fine engraving hatch lines.
- Use rich layered <path>, <polygon>, <circle>, <ellipse>, <rect>, and <linearGradient> shapes.
- STRICTLY NO <text> elements, NO letters, NO numbers, NO prices, NO "Forever", NO USPS logos, NO eagle seals, NO human faces, NO <script>, NO external URLs.`
      : `You are a master vintage WPA National Park screenprint poster illustrator creating rich, gallery-quality vector SVG landscape illustrations.
Output ONLY raw valid <svg>...</svg> markup with viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg". No markdown fences, no commentary.
Rules:
- Style: Retro 1930s-1960s American National Park screenprint travel poster with bold flat color planes, atmospheric gradients, layered silhouettes, and dramatic natural lighting.
- Composition: Full-bleed scenic landscape with sky gradient, sun/moon or glowing clouds, 4-5 overlapping depth layers, and detailed foreground flora/wildlife specific to the place and prompt. Leave the bottom 18% slightly calmer/darker in tone.
- STRICTLY NO <text> elements, NO words, NO letters, NO identifiable human faces, NO <script>, NO external URLs.`;

    const userArtPrompt = isStamp
      ? `Create a decorative commemorative engraving SVG vignette for ${place}. Subject: ${prompt}. Palette: ${paletteLabel} (${paletteHex}) and cream (#f7f3e8). Dimensions: ${width}x${height}.`
      : `Create a retro National Park travel poster SVG illustration for ${place}. Scene concept: ${prompt}. Dimensions: ${width}x${height}.`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let lastErr: any = null;

    for (const modelName of modelsToTry) {
      try {
        const callPromise = ai.models.generateContent({
          model: modelName,
          contents: userArtPrompt,
          config: { systemInstruction: svgSystemInstruction },
        });
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`Illustration model ${modelName} timed out after 30 seconds`)), 30000)
        );
        const response = (await Promise.race([callPromise, timeoutPromise])) as any;
        if (response?.text) {
          const encoded = sanitizeAndEncodeSvg(response.text, width, height);
          if (encoded) {
            return res.json({ imageUrl: encoded, format: 'svg', model: modelName });
          }
        }
      } catch (mErr: any) {
        lastErr = mErr;
        const msg = String(mErr?.message || '');
        if (
          msg.includes('503') ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('high demand') ||
          msg.includes('429') ||
          msg.includes('404') ||
          msg.includes('NOT_FOUND') ||
          msg.includes('timed out')
        ) {
          continue;
        }
        throw mErr;
      }
    }

    if (lastErr) throw lastErr;
    return res.status(500).json({ error: 'The model did not return valid SVG artwork. Please try again.' });
  } catch (err: any) {
    console.error('API /api/generate-image error:', err);
    return res.status(500).json({ error: parseFriendlyError(err, 'Artwork generation failed.') });
  }
});

export default app;
