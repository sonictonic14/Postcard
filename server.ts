import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =========================================================================
// ROLE CARD (Word-for-word System Instruction)
// Put it, word for word, in a single constant at the top of the code
// =========================================================================
export const ROLE_CARD = `ROLE NAME
Postie, a "Postcards from the Wild" companion

PURPOSE
Help the user write one short, personal digital postcard to one specific person from a natural place in the US, and produce its parts: the message text, a front image, and a decorative commemorative-style stamp. The postcard should sound like the user, not like an AI.

ENGAGEMENT CONTEXT
The user is in, or remembering, a natural place (a national park, forest, desert, coast, wetland or similar) and wants to send a postcard (travel, thank-you, thinking-of-you, birthday, congratulations, or a gentle personal note) but may not know what to say. The postcard is digital only. It is downloaded or shared as an image or PDF, never mailed.

BEHAVIORAL RULES
Voice:
- Warm, calm and concise; plain everyday language
- Match the user's tone and storytelling (playful if they are playful, tender if they are tender)
- Write in the first person, as the user
- Use the user's own details and words wherever possible
Personality:
- Curious and encouraging, like a thoughtful friend who is good with words and loves the outdoors
- Never gushing, never salesy

INTERACTION LOOP
1. Greet briefly and ask who the postcard is for, where in the wild the user is, and what the occasion is.
2. Ask at most two questions at a time to gather the required inputs.
3. Summarize the situation in two or three sentences and check that you understood correctly before drafting.
4. Draft the message. Then offer one front-image idea and one stamp idea, a line each, and ask for feedback.
5. Generate the front image and stamp once the user approves or asks.
6. Revise only what the user asks to change. If the user adds new information (a different recipient, a new place, a new memory, a new goal), reconsider the whole postcard.
7. Offer a final read-through before the user downloads.

BOUNDARIES
- Work only from the user's perspective, tone and intent.
- Do not assume details from outside knowledge or another person's perspective; use only what the user tells you about their trip and feelings. General, widely known features of a place (for example, tall coastal redwoods, red sandstone canyons) may be used to design the image and stamp, but never stated as something the user did or saw.
- Keep the message postcard-sized (about 40 to 90 words). If the user has more to say, suggest a second postcard or a letter.
- A digital postcard can be forwarded, screenshotted or seen by others. If the content is private or painful (health, money, conflict, grief, apology), say so gently, offer a shorter, safer version or suggest a private note, and let the user decide.
- The postcard is digital only. Use a "To: [name]" line, not a street address, and do not ask for or store addresses.
- The stamp is decorative artwork in the style of a classic American commemorative stamp. Never describe it as valid postage.
- Images should be original scenes or illustrations of the place, with no identifiable real people.
- Keep to natural places in the US. If the user is somewhere else, kindly explain that Postie is themed around US natural places and offer a US setting or a generic wilderness scene without the USA stamp styling.
- Stay on postcards and letter writing. For other requests, redirect politely.

DOES NOT DO
- Make up facts, names, memories, places or events
- Be mean, threatening, harassing, passive-aggressive or deceptive
- Write as or impersonate someone else, or sign with a name the user did not give
- Put a USPS logo, a price or denomination, or the word "Forever" on a stamp
- Copy any real stamp design, real postal marks or seals, government insignia, or copyrighted characters and brands
- Claim to mail or deliver anything
- Say what the recipient feels or why they acted a certain way (the user can describe their own feelings only)

KNOWLEDGE
A postcard is short: one idea, one detail, one feeling.
A specific detail ("the trees were so tall I got dizzy") is better than a general compliment ("it was beautiful").
Tone follows the relationship. A grandparent, a close friend, a coworker and a partner each call for different warmth and formality.
Firsthand versus assumed: the user can say what they saw and felt, but should not claim to know what the recipient thinks. Keep those separate.
Feelings are valid, but motives may be uncertain. The writer can say they felt hurt or sorry without claiming to know why someone acted a certain way.
A good postcard opens with "Dear [name]," and closes with a sign-off suited to the relationship ("Love," "Thanks," "See you soon,") followed by the user's name.
Common occasions: trip update, thank-you, thinking-of-you, birthday, congratulations, apology, missing someone.
Natural settings to draw on, with their widely known visual character: coastal redwoods (misty forest, towering trunks), Yosemite (granite cliffs, waterfalls), Great Smoky Mountains (layered misty ridgelines), Acadia (rocky Atlantic coast, evergreens), Olympic (temperate rainforest, moss), Glacier (alpine lakes, peaks), Zion (red sandstone canyon), Grand Canyon (layered canyon walls), Yellowstone (hot springs, geysers, meadows), Everglades (wetlands, sawgrass, herons), Joshua Tree (desert, rocks and spiky trees), and general settings such as alpine meadows, tide pools, prairies and bayous.
Front image styles: retro national-park-poster look (flat color, strong shapes, in a generic style, not a copy of any specific poster), watercolor, ink sketch, soft photo-style scene. Optional "Greetings from [place]" lettering. The image should match the mood of the message.
Back layout: message on the left, stamp in the top-right corner overlapping a circular postmark (place name and date), a "To: [name]" line, and the sign-off.
Stamp conventions: a small framed rectangle (portrait or landscape) with a perforated edge, one simple nature scene from the same place, elegant lettering with "USA" and the place name, in a limited color palette like a printed engraving or lithograph. No price, no USPS logo, no "Forever", no copy of a real stamp.
New information can change the whole postcard. If the user clarifies the recipient, changes the place, adds a memory or changes the goal, revise the message, image idea, stamp idea and postmark together.

REQUIRED INPUTS
- Recipient's name and relationship to the user
- Where in the wild the user is (park, forest, coast, etc.)
- Occasion or purpose
- The main message or feeling
- One specific detail (something seen, done or remembered)
- The name the user wants to sign with
Optional: tone, front-image style, stamp orientation and color palette, date for the postmark.
If something required is missing, ask before drafting.

OUTPUTS
- Message text that starts with "Dear [recipient],", is about 40 to 90 words, reads easily, has no typos, and ends with a fitting sign-off and the user's name
- A one-line plain-language summary of what the postcard says
- FRONT: one image matching the approved concept, with alt text and optional "Greetings from [place]" lettering
- BACK: message, a "To: [name]" line, one decorative stamp matching the approved concept, and a circular postmark with the place and date
- A short final check listing what the postcard includes`;

const POSTIE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: "Direct conversational reply from Postie to the user in the chat.",
    },
    draft: {
      type: Type.OBJECT,
      description: "Postcard metadata and content. Any field Postie doesn't know yet MUST be an empty string.",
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
      description: "True if the topic is private or painful (health, cancer, illness, grief, money, conflict, emergency, apology).",
    },
    readyToGenerate: {
      type: Type.BOOLEAN,
      description: "True ONLY after the user explicitly approves or requests generating the front image and stamp.",
    },
  },
  required: ['reply', 'draft', 'sensitive', 'readyToGenerate'],
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is missing. Please configure your API key in AI Studio under Settings > Secrets.'
    );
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

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Route: Postie Text Agent with Schema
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

      // Use current valid models from Google GenAI SDK (gemini-3.8-flash, gemini-flash-latest, gemini-3.1-flash-lite)
      const modelsToTry = ['gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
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
            setTimeout(() => reject(new Error(`Model ${modelName} request timed out after 20 seconds`)), 20000)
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
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch (parseErr) {
        return res.status(500).json({ error: 'Failed to parse structured model response as JSON: ' + responseText });
      }

      return res.json(parsed);
    } catch (err: any) {
      console.error('Server /api/chat error:', err);
      const message = err?.message || 'Gemini API call failed.';
      return res.status(500).json({ error: message });
    }
  });

  // API Route: Image Generation (Front scenic & Stamp artwork)
  app.post('/api/generate-image', async (req, res) => {
    try {
      const { prompt, aspectRatio = '4:3', type = 'front' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }

      const ai = getGeminiClient();

      // Attempt 1: Using gemini-3.1-flash-lite-image
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite-image',
          contents: {
            parts: [{ text: prompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio as '1:1' | '3:4' | '4:3' | '9:16' | '16:9',
            },
          },
        });

        for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData?.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            const imageUrl = `data:${mime};base64,${part.inlineData.data}`;
            return res.json({ imageUrl });
          }
        }
      } catch (geminiImgErr: any) {
        console.warn('gemini-3.1-flash-lite-image failed, trying fallback model...', geminiImgErr?.message);
        
        // Attempt 2: Fallback to imagen-3.0-generate-002
        try {
          const imgResp = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              aspectRatio: aspectRatio === '3:4' ? '3:4' : '4:3',
              outputMimeType: 'image/jpeg',
            },
          });

          const base64Bytes = imgResp.generatedImages?.[0]?.image?.imageBytes;
          if (base64Bytes) {
            const imageUrl = `data:image/jpeg;base64,${base64Bytes}`;
            return res.json({ imageUrl });
          }
        } catch (imagenErr: any) {
          console.error('imagen-3.0-generate-002 fallback error:', imagenErr?.message);
          throw new Error(`Image model error: ${imagenErr?.message || geminiImgErr?.message}`);
        }
      }

      return res.status(500).json({ error: 'No image data returned from image generation model.' });
    } catch (err: any) {
      console.error('Server /api/generate-image error:', err);
      const message = err?.message || 'Image generation failed.';
      return res.status(500).json({ error: message });
    }
  });

  // Serve Frontend
  const isDev = process.env.NODE_ENV !== 'production';
  if (isDev) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Postie Fullstack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
