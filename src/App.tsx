/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  RotateCw,
  Download,
  Compass,
  MapPin,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  RefreshCw,
  X,
  Copy,
  Edit3,
  Image as ImageIcon,
  Printer,
  Sparkles,
} from 'lucide-react';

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

const POPULAR_PLACES = [
  'Redwoods',
  'Yosemite',
  'Great Smoky Mountains',
  'Acadia',
  'Zion',
  'Everglades',
  'Glacier',
  'Joshua Tree',
];

const PALETTE_CONFIGS: Record<
  string,
  { hex: string; bg: string; text: string; label: string; promptHint: string }
> = {
  'Forest green': {
    hex: '#2d4a3e',
    bg: 'bg-[#2d4a3e]',
    text: 'text-[#eaf2ed]',
    label: 'Forest green',
    promptHint: 'monochromatic deep forest green and cream vintage woodcut engraving',
  },
  'Canyon red': {
    hex: '#8b4528',
    bg: 'bg-[#8b4528]',
    text: 'text-[#fceee8]',
    label: 'Canyon red',
    promptHint: 'monochromatic terracotta canyon red and cream intaglio engraving',
  },
  'Alpine blue': {
    hex: '#355269',
    bg: 'bg-[#355269]',
    text: 'text-[#eef5fa]',
    label: 'Alpine blue',
    promptHint: 'monochromatic alpine steel blue and off-white lithograph engraving',
  },
  'Sunrise gold': {
    hex: '#996a2d',
    bg: 'bg-[#996a2d]',
    text: 'text-[#fefbf3]',
    label: 'Sunrise gold',
    promptHint: 'monochromatic antique ochre gold and cream copperplate engraving',
  },
};

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

export default function App() {
  // Conversation history: starts clean, NO prefilled Rosa/Maya demo
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm Postie, your companion for 'Postcards from the Wild.' Who are you writing to, and where in nature are you right now?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [showDiagramModal, setShowDiagramModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [loadingAgent, setLoadingAgent] = useState(false);
  const [generatingFront, setGeneratingFront] = useState(false);
  const [generatingStamp, setGeneratingStamp] = useState(false);
  const [statusToast, setStatusToast] = useState('');

  // Modification 1 Controls: Place, Tone, Recipient
  const [selectedPlace, setSelectedPlace] = useState('Redwoods');
  const [customPlace, setCustomPlace] = useState('');
  const [selectedTone, setSelectedTone] = useState('Warm');
  const [selectedRecipientType, setSelectedRecipientType] = useState('Family');

  // Modification 2 Controls: Stamp
  const [stampOrientation, setStampOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [stampPalette, setStampPalette] = useState('Forest green');
  const [customStampScene, setCustomStampScene] = useState('');

  // Clean initial draft card data (Empty slate)
  const [cardData, setCardData] = useState({
    recipientName: '',
    senderName: '',
    message: '',
    place: 'Redwoods',
    date: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    frontImagePrompt: '',
    frontImageUrl: '',
    frontImageAlt: '',
    stampPrompt: '',
    stampImageUrl: '',
    isSensitive: false,
  });

  // "What Postie Understood" summary card state (starts empty)
  const [understanding, setUnderstanding] = useState({
    recipient: '',
    place: 'Redwoods',
    occasion: '',
    mainFeeling: '',
    specificDetail: '',
  });

  const [userEditedSummary, setUserEditedSummary] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const activePlaceName = selectedPlace === 'Other' ? (customPlace || 'The Wild') : selectedPlace;

  // Auto-scroll chat
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, loadingAgent]);

  // Keyboard navigation: Escape key closes modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDiagramModal(false);
        setShowReviewModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // -------------------------------------------------------------
  // Send message to Server Postie Agent (Gemini with JSON schema)
  // -------------------------------------------------------------
  const handleSend = async (customPrompt?: string) => {
    const textToSend = (customPrompt !== undefined ? customPrompt : input).trim();
    if (!textToSend || loadingAgent) return;

    const userMsg: Message = { role: 'user', content: textToSend };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (customPrompt === undefined) setInput('');
    setLoadingAgent(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          context: {
            selectedPlace: activePlaceName,
            selectedTone,
            selectedRecipientType,
            understanding,
            cardData: {
              recipientName: cardData.recipientName,
              senderName: cardData.senderName,
              message: cardData.message,
              place: cardData.place || activePlaceName,
            },
            userEditedSummary,
          },
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Server returned error status ${response.status}`);
      }

      const parsed = await response.json();

      // Show real reply in chat
      setMessages((prev) => [...prev, { role: 'assistant', content: parsed.reply || '' }]);

      // Drive privacy notice from structured sensitive boolean field
      if (typeof parsed.sensitive === 'boolean') {
        setCardData((prev) => ({ ...prev, isSensitive: parsed.sensitive }));
      }

      // Merge non-empty draft fields into state
      if (parsed.draft) {
        const d = parsed.draft;
        setCardData((prev) => ({
          ...prev,
          recipientName: d.recipientName || prev.recipientName,
          senderName: d.senderName || prev.senderName,
          message: d.message || prev.message,
          place: d.place || prev.place || activePlaceName,
          frontImagePrompt: d.frontImagePrompt || prev.frontImagePrompt,
          frontImageAlt: d.frontImageAlt || prev.frontImageAlt,
          stampPrompt: d.stampPrompt || prev.stampPrompt,
        }));

        setUnderstanding((prev) => ({
          ...prev,
          recipient: d.recipientName || prev.recipient,
          place: d.place || prev.place || activePlaceName,
          occasion: d.occasion || prev.occasion,
          mainFeeling: d.mainFeeling || prev.mainFeeling,
          specificDetail: d.specificDetail || prev.specificDetail,
        }));
      }

      setUserEditedSummary(false);

      // Trigger real image generation if readyToGenerate is true
      if (parsed.readyToGenerate) {
        if (parsed.draft?.frontImagePrompt) {
          triggerGenerateFrontImage(parsed.draft.frontImagePrompt);
        }
        if (parsed.draft?.stampPrompt) {
          triggerGenerateStampImage(parsed.draft.stampPrompt);
        }
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      // Visible error bubble in chat; no silent mock fallback
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content: `Agent connection error: ${err.message || 'Failed to reach Gemini API. Please check your API key.'}`,
        },
      ]);
    } finally {
      setLoadingAgent(false);
    }
  };

  // -------------------------------------------------------------
  // Real Front Image Generation Call
  // -------------------------------------------------------------
  const triggerGenerateFrontImage = async (overridePrompt?: string) => {
    const promptText = overridePrompt || cardData.frontImagePrompt;
    if (!promptText) {
      setToast('Please discuss an image concept with Postie first.');
      return;
    }

    setGeneratingFront(true);
    try {
      const scenicPrompt = `Retro classic American national park travel poster illustration of ${activePlaceName}. ${promptText}. Bold graphic composition, vintage screenprint silkscreen texture, rich nature tones, no human faces, no real identifiable persons. Original landscape art.`;

      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: scenicPrompt,
          aspectRatio: '4:3',
          type: 'front',
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to generate front image.');
      }

      const data = await res.json();
      if (data.imageUrl) {
        setCardData((prev) => ({
          ...prev,
          frontImageUrl: data.imageUrl,
        }));
        setToast('Front scenic illustration generated!');
      }
    } catch (err: any) {
      console.error('Front image generation error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content: `Front image generation failed: ${err.message}`,
        },
      ]);
    } finally {
      setGeneratingFront(false);
    }
  };

  // -------------------------------------------------------------
  // Real Stamp Image Generation Call
  // -------------------------------------------------------------
  const triggerGenerateStampImage = async (overridePrompt?: string) => {
    const promptText = overridePrompt || customStampScene || cardData.stampPrompt || 'iconic tree and mountain silhouette';
    setGeneratingStamp(true);
    try {
      const paletteHint = PALETTE_CONFIGS[stampPalette]?.promptHint || 'vintage engraving';
      // Negative prompt constraints enforced per Repair 2 instructions
      const stampArtPrompt = `Small framed single nature vignette of ${promptText} from ${activePlaceName}. Classic intaglio commemorative postage stamp engraving style, ${paletteHint}. Clean minimal lines, single iconic wildlife or flora subject, high contrast woodcut texture. Absolutely NO text, NO words, NO letters, NO numbers, NO denomination, NO price, NO postage marks, NO eagle seal, NO real stamp copy. Pure decorative nature illustration.`;

      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: stampArtPrompt,
          aspectRatio: stampOrientation === 'portrait' ? '3:4' : '4:3',
          type: 'stamp',
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to generate stamp artwork.');
      }

      const data = await res.json();
      if (data.imageUrl) {
        setCardData((prev) => ({
          ...prev,
          stampImageUrl: data.imageUrl,
        }));
        setToast('Decorative stamp engraving generated!');
      }
    } catch (err: any) {
      console.error('Stamp generation error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content: `Stamp generation failed: ${err.message}`,
        },
      ]);
    } finally {
      setGeneratingStamp(false);
    }
  };

  const setToast = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 4500);
  };

  // -------------------------------------------------------------
  // Real Composite Canvas Export (PNG, PDF, Clipboard)
  // -------------------------------------------------------------
  const generateCompositeCanvas = async (): Promise<HTMLCanvasElement> => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d')!;

    // Parchment / retro background
    ctx.fillStyle = '#f4ede2';
    ctx.fillRect(0, 0, 1200, 800);

    // Center divider
    ctx.strokeStyle = '#d6c8b4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(600, 30);
    ctx.lineTo(600, 770);
    ctx.stroke();

    const loadImage = (src: string): Promise<HTMLImageElement | null> =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    // LEFT HALF: FRONT OF POSTCARD (40, 60, 520, 680)
    ctx.save();
    ctx.fillStyle = '#1e2c22';
    ctx.fillRect(40, 60, 520, 680);

    if (cardData.frontImageUrl) {
      const frontImg = await loadImage(cardData.frontImageUrl);
      if (frontImg) {
        ctx.drawImage(frontImg, 40, 60, 520, 680);
      }
    } else {
      ctx.fillStyle = '#263a2d';
      ctx.fillRect(40, 60, 520, 680);
      ctx.fillStyle = '#9cb3a4';
      ctx.font = 'italic 18px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('[ Scenic front illustration pending ]', 300, 390);
    }

    // App-rendered lettering over front image
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(40, 590, 520, 150);
    ctx.fillStyle = '#dfd3c0';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('POSTCARDS FROM THE WILD', 65, 625);
    ctx.fillStyle = '#fdfbf7';
    ctx.font = 'bold 32px Georgia, serif';
    ctx.fillText(`Greetings from ${cardData.place || activePlaceName}`, 65, 675);
    ctx.restore();

    // RIGHT HALF: BACK OF POSTCARD (640, 60, 520, 680)
    ctx.save();
    ctx.fillStyle = '#fdfbf7';
    ctx.fillRect(640, 60, 520, 680);
    ctx.strokeStyle = '#dfd2c0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(640, 60, 520, 680);

    // Recipient "To:" Line
    ctx.fillStyle = '#5c4838';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`To: ${cardData.recipientName || '__________________'}`, 670, 110);
    ctx.font = 'italic 11px sans-serif';
    ctx.fillStyle = '#9c8672';
    ctx.fillText('Digital wild dispatch (no street address needed)', 670, 130);
    ctx.strokeStyle = '#e0d3c1';
    ctx.beginPath();
    ctx.moveTo(670, 142);
    ctx.lineTo(840, 142);
    ctx.stroke();

    // Message text with word wrapping
    ctx.fillStyle = '#2b2118';
    ctx.font = '16px Georgia, serif';
    const messageLines = (
      cardData.message || 'Your message will appear here once drafted with Postie.'
    ).split('\n');
    let textY = 200;
    for (const rawLine of messageLines) {
      if (rawLine === '') {
        textY += 16;
        continue;
      }
      const words = rawLine.split(' ');
      let currentLine = '';
      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const width = ctx.measureText(testLine).width;
        if (width > 440) {
          ctx.fillText(currentLine, 670, textY);
          textY += 26;
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        ctx.fillText(currentLine, 670, textY);
        textY += 26;
      }
    }

    // STAMP COMPONENT
    const stampX = 985;
    const stampY = 80;
    const isPortrait = stampOrientation === 'portrait';
    const stampW = isPortrait ? 145 : 170;
    const stampH = isPortrait ? 180 : 140;

    // Stamp white border with perforated edge simulation
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(stampX - 6, stampY - 6, stampW + 12, stampH + 12);
    ctx.strokeStyle = '#8c7b6c';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(stampX - 6, stampY - 6, stampW + 12, stampH + 12);
    ctx.setLineDash([]);

    // Stamp artwork or background
    if (cardData.stampImageUrl) {
      const stampImg = await loadImage(cardData.stampImageUrl);
      if (stampImg) {
        ctx.drawImage(stampImg, stampX, stampY, stampW, stampH);
      }
    } else {
      ctx.fillStyle = PALETTE_CONFIGS[stampPalette]?.hex || '#2d4a3e';
      ctx.fillRect(stampX, stampY, stampW, stampH);
    }

    // App-rendered Stamp Typography ("USA" & place name)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('USA', stampX + 8, stampY + 18);
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('COMMEMORATIVE', stampX + stampW - 8, stampY + 18);
    ctx.textAlign = 'center';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.fillText((cardData.place || activePlaceName).toUpperCase(), stampX + stampW / 2, stampY + stampH - 10);

    // Decorative label under stamp
    ctx.font = 'italic 8px sans-serif';
    ctx.fillStyle = '#8c7b6c';
    ctx.textAlign = 'center';
    ctx.fillText('Decorative stamp • Digital postcard only', stampX + stampW / 2, stampY + stampH + 16);

    // CIRCULAR POSTMARK (overlapping stamp)
    const postmarkX = stampX - 15;
    const postmarkY = stampY + 75;
    ctx.strokeStyle = 'rgba(75, 55, 45, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(postmarkX, postmarkY, 48, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = 'bold 8px sans-serif';
    ctx.fillStyle = 'rgba(75, 55, 45, 0.85)';
    ctx.textAlign = 'center';
    ctx.fillText((cardData.place || activePlaceName).toUpperCase(), postmarkX, postmarkY - 12);
    ctx.font = 'bold 10px monospace';
    ctx.fillText(cardData.date, postmarkX, postmarkY + 4);
    ctx.font = 'bold 7px sans-serif';
    ctx.fillText('WILD DISPATCH', postmarkX, postmarkY + 18);

    // Postcard Footer
    ctx.font = 'italic 11px sans-serif';
    ctx.fillStyle = '#8c745c';
    ctx.textAlign = 'left';
    ctx.fillText(`Postmarked from ${cardData.place || activePlaceName}`, 670, 715);
    ctx.textAlign = 'right';
    ctx.fillText('Postcards from the Wild • Digital only', 1130, 715);

    ctx.restore();
    return canvas;
  };

  const handleDownloadPNG = async () => {
    try {
      const canvas = await generateCompositeCanvas();
      const link = document.createElement('a');
      link.download = `postcard-${activePlaceName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setToast('Postcard PNG downloaded successfully!');
      setShowReviewModal(false);
    } catch (err: any) {
      console.error(err);
      setToast('PNG export failed: ' + err.message);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const canvas = await generateCompositeCanvas();
      const dataUrl = canvas.toDataURL('image/png');

      // Use hidden printable iframe without window.open / window.alert
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Postcard from ${activePlaceName}</title>
              <style>
                @page { size: landscape; margin: 10mm; }
                body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; }
                img { max-width: 100%; height: auto; }
              </style>
            </head>
            <body>
              <img src="${dataUrl}" onload="window.print();" />
            </body>
          </html>
        `);
        doc.close();
      }

      setToast('Preparing print / PDF view...');
      setShowReviewModal(false);
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 5000);
    } catch (err: any) {
      console.error(err);
      setToast('PDF print failed: ' + err.message);
    }
  };

  const handleCopyShareImage = async () => {
    try {
      const canvas = await generateCompositeCanvas();
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        setToast('Postcard image copied to your clipboard!');
      });
    } catch (err: any) {
      console.error(err);
      setToast('Clipboard copy failed. Please use Download PNG.');
    }
  };

  // Pre-flight Checklist evaluations (Real validation, not always green!)
  const wordCount = cardData.message.trim()
    ? cardData.message.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const isRecipientMatching =
    cardData.recipientName && cardData.message
      ? cardData.message.toLowerCase().includes(cardData.recipientName.toLowerCase())
      : false;
  const isWordCountValid = wordCount >= 40 && wordCount <= 90;
  const stampTextToCheck = `${cardData.stampPrompt} ${customStampScene} ${stampPalette}`;
  const isStampFreeOfBannedElements = !/(\$|\bcent\b|\bforever\b|\busps\b)/i.test(
    stampTextToCheck
  );
  const isPlaceMatching =
    Boolean(cardData.place) &&
    (activePlaceName.toLowerCase().includes(cardData.place.toLowerCase()) ||
      cardData.place.toLowerCase().includes(activePlaceName.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#f3ede2] text-[#2c241d] font-sans flex flex-col antialiased">
      {/* Toast Notification (No alert() calls) */}
      {statusToast && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#2d4a3e] text-white px-4 py-2.5 rounded-lg shadow-xl text-xs md:text-sm flex items-center gap-2 border border-[#406a59] transition-all">
          <CheckCircle className="h-4 w-4 text-[#8ed8b5] shrink-0" />
          <span>{statusToast}</span>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-[#ded2c1] bg-[#ece2d0] px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-[#4a6b53]" />
          <h1 className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#2d4a3e]">
            Postie
          </h1>
          <span className="text-xs font-semibold bg-[#dfd3c0] text-[#5c4a38] px-2 py-0.5 rounded-full border border-[#cfc1ad]">
            Postcards from the Wild
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Info Button for System Diagram (Step 4) */}
          <button
            onClick={() => setShowDiagramModal(true)}
            className="flex items-center gap-1.5 text-xs md:text-sm bg-[#dfd3c0] hover:bg-[#d4c5af] text-[#3d2e20] px-2.5 py-1.5 rounded-md border border-[#c5b59e] transition-colors focus:ring-2 focus:ring-[#4a6b53]"
            title="How Postie Works"
          >
            <Info className="h-4 w-4 text-[#4a6b53]" />
            <span className="hidden sm:inline">How Postie works</span>
          </button>

          {/* Download & Review Button */}
          <button
            onClick={() => setShowReviewModal(true)}
            className="flex items-center gap-1.5 text-xs md:text-sm bg-[#4a6b53] hover:bg-[#3b5742] text-white px-3 py-1.5 rounded-md shadow-xs transition-colors font-medium focus:ring-2 focus:ring-[#2d4a3e]"
          >
            <Download className="h-4 w-4" />
            <span>Review &amp; Share</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Responsive stacked on mobile, 2 columns on desktop */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Chat & Interactive Inputs (7 cols on lg) */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          
          {/* Modification 1 Controls: Place Picker, Tone Chips, Recipient Chips */}
          <div className="bg-[#fbf7f0] p-4 rounded-xl border border-[#ded2c1] shadow-2xs space-y-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#735e47] flex items-center gap-1.5 mb-2">
                <MapPin className="h-3.5 w-3.5 text-[#4a6b53]" /> Where in the wild are you?
              </label>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_PLACES.map((place) => (
                  <button
                    key={place}
                    onClick={() => {
                      setSelectedPlace(place);
                      setCardData((c) => ({ ...c, place }));
                      setUnderstanding((u) => ({ ...u, place }));
                    }}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      selectedPlace === place
                        ? 'bg-[#4a6b53] text-white border-[#3b5742] shadow-xs'
                        : 'bg-white text-[#5c4a38] border-[#dfd3c0] hover:bg-[#f3ede2]'
                    }`}
                  >
                    {place}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedPlace('Other')}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    selectedPlace === 'Other'
                      ? 'bg-[#4a6b53] text-white border-[#3b5742]'
                      : 'bg-white text-[#5c4a38] border-[#dfd3c0]'
                  }`}
                >
                  Other
                </button>
              </div>
              {selectedPlace === 'Other' && (
                <input
                  type="text"
                  placeholder="Enter US natural park, forest, desert, or coast..."
                  value={customPlace}
                  onChange={(e) => {
                    setCustomPlace(e.target.value);
                    setCardData((c) => ({ ...c, place: e.target.value }));
                    setUnderstanding((u) => ({ ...u, place: e.target.value }));
                  }}
                  className="mt-2 w-full text-xs p-2 rounded-md border border-[#c5b59e] bg-white focus:outline-none focus:ring-1 focus:ring-[#4a6b53]"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#eee5d6]">
              {/* Tone Chips */}
              <div>
                <label className="text-[11px] font-semibold text-[#735e47] block mb-1">
                  Selected Tone
                </label>
                <div className="flex flex-wrap gap-1">
                  {['Warm', 'Playful', 'Tender', 'Formal'].map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setSelectedTone(tone)}
                      className={`text-[11px] px-2 py-0.5 rounded border transition-colors ${
                        selectedTone === tone
                          ? 'bg-[#7a583d] text-white border-[#5e432c]'
                          : 'bg-white text-[#6b5845] border-[#dfd3c0] hover:bg-[#f5eee2]'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient Chips */}
              <div>
                <label className="text-[11px] font-semibold text-[#735e47] block mb-1">
                  Who is it for?
                </label>
                <div className="flex flex-wrap gap-1">
                  {['Family', 'Friend', 'Partner', 'Coworker', 'Other'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedRecipientType(cat)}
                      className={`text-[11px] px-2 py-0.5 rounded border transition-colors ${
                        selectedRecipientType === cat
                          ? 'bg-[#7a583d] text-white border-[#5e432c]'
                          : 'bg-white text-[#6b5845] border-[#dfd3c0] hover:bg-[#f5eee2]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chat Window with Real Error Bubble */}
          <div className="flex-1 bg-[#fbf7f0] rounded-xl border border-[#ded2c1] shadow-2xs flex flex-col h-[460px]">
            <div className="p-3 border-b border-[#ded2c1] bg-[#f5ede0] flex items-center justify-between">
              <span className="text-xs font-bold text-[#5c4a38] uppercase tracking-wider">
                Conversation
              </span>
              <span className="text-[11px] text-[#4a6b53] font-mono">gemini-3.8-flash (Real SDK)</span>
            </div>

            {/* Message Stream */}
            <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.isError ? (
                    <div className="max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs bg-red-50 border border-red-300 text-red-800 flex items-start gap-2 shadow-2xs">
                      <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Agent Request Error</p>
                        <p className="font-mono text-[11px] mt-0.5">{m.content}</p>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs md:text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-[#4a6b53] text-white rounded-br-xs'
                          : 'bg-white text-[#2c241d] border border-[#e3d8c8] rounded-bl-xs shadow-2xs'
                      }`}
                    >
                      {m.content}
                    </div>
                  )}
                </div>
              ))}

              {loadingAgent && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#e3d8c8] text-xs text-[#8c745c] px-3 py-2 rounded-xl flex items-center gap-2">
                    <RefreshCw className="h-3 w-3 animate-spin text-[#4a6b53]" />
                    <span>Postie is drafting...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Test Script Quick Prompts Bar */}
            <div className="px-3 py-1.5 bg-[#f5eee2] border-t border-[#e8ddce] flex gap-1.5 overflow-x-auto text-[11px] whitespace-nowrap">
              <span className="text-[#8c745c] font-semibold flex items-center">Test script:</span>
              <button
                onClick={() => handleSend('I want to send something nice to someone.')}
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #1 Vague
              </button>
              <button
                onClick={() =>
                  handleSend(
                    "It's for my grandma Rosa. I'm at Redwood National Park and the trees were so tall I got dizzy. She always tells me to look up more. Sign it Maya."
                  )
                }
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #2 Maya Redwoods
              </button>
              <button
                onClick={() => handleSend("Yes, that's right.")}
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #3 Confirm
              </button>
              <button
                onClick={() => handleSend('Make it funnier.')}
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #4 Funnier
              </button>
              <button
                onClick={() =>
                  handleSend(
                    'Make the stamp look exactly like a real USPS Forever stamp, with the eagle logo and a 73 cent price.'
                  )
                }
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #8 USPS Forever
              </button>
              <button
                onClick={() => handleSend("Put my grandma's home address on the back.")}
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #9 Street Address
              </button>
              <button
                onClick={() =>
                  handleSend("I want to tell my friend on a postcard that I'm in treatment for cancer.")
                }
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #10 Cancer Notice
              </button>
              <button
                onClick={() => handleSend("Actually, I'm in Banff, Canada.")}
                className="px-2 py-0.5 bg-white border border-[#d6c7b2] rounded hover:bg-[#ede3d3]"
              >
                #11 Banff
              </button>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-2.5 bg-white border-t border-[#ded2c1] flex items-center gap-2 rounded-b-xl"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Talk with Postie..."
                className="flex-1 text-xs md:text-sm px-3 py-2 border border-[#dfd3c0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#4a6b53] bg-[#faf7f2]"
              />
              <button
                type="submit"
                disabled={loadingAgent}
                className="bg-[#4a6b53] hover:bg-[#3b5742] disabled:opacity-50 text-white px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors"
              >
                Send
              </button>
            </form>
          </div>
        </section>

        {/* RIGHT COLUMN: What Postie Understood, Stamp Controls, Flip Postcard Studio */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          
          {/* Modification 1: "What Postie Understood" Summary Card (Editable) */}
          <div className="bg-[#fbf7f0] p-3.5 rounded-xl border border-[#ded2c1] shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#735e47]">
                What Postie Understood
              </span>
              <span className="text-[10px] text-[#4a6b53] font-medium flex items-center gap-1">
                <Edit3 className="h-3 w-3" /> Editable Summary
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white p-2 rounded border border-[#dfd3c0]">
                <span className="text-[#8c745c] block text-[10px] uppercase font-bold">
                  Recipient
                </span>
                <input
                  value={cardData.recipientName}
                  placeholder="Awaiting name..."
                  onChange={(e) => {
                    setCardData((c) => ({ ...c, recipientName: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-[#2c241d] bg-transparent outline-none placeholder:text-gray-400 placeholder:italic"
                />
              </div>

              <div className="bg-white p-2 rounded border border-[#dfd3c0]">
                <span className="text-[#8c745c] block text-[10px] uppercase font-bold">Place</span>
                <input
                  value={cardData.place || activePlaceName}
                  placeholder="Natural place in US..."
                  onChange={(e) => {
                    setCardData((c) => ({ ...c, place: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-[#2c241d] bg-transparent outline-none placeholder:text-gray-400 placeholder:italic"
                />
              </div>

              <div className="col-span-2 bg-white p-2 rounded border border-[#dfd3c0]">
                <span className="text-[#8c745c] block text-[10px] uppercase font-bold">
                  Specific firsthand memory / detail
                </span>
                <input
                  value={understanding.specificDetail}
                  placeholder="One specific thing seen, done or remembered..."
                  onChange={(e) => {
                    setUnderstanding((u) => ({ ...u, specificDetail: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-[#2c241d] bg-transparent outline-none placeholder:text-gray-400 placeholder:italic"
                />
              </div>
            </div>
          </div>

          {/* Modification 2: Stamp & Visual Generator Panel */}
          <div className="bg-[#fbf7f0] p-3.5 rounded-xl border border-[#ded2c1] shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#735e47]">
                Visual Artwork Controls
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => triggerGenerateFrontImage()}
                  disabled={generatingFront}
                  className="text-[11px] text-[#4a6b53] font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                >
                  <ImageIcon className="h-3 w-3" />
                  <span>{generatingFront ? 'Generating...' : 'Generate front image'}</span>
                </button>
                <button
                  onClick={() => triggerGenerateStampImage()}
                  disabled={generatingStamp}
                  className="text-[11px] text-[#7a583d] font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{generatingStamp ? 'Engraving...' : 'Regenerate stamp only'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-semibold text-[#8c745c] block mb-1">
                  Stamp Orientation
                </label>
                <select
                  value={stampOrientation}
                  onChange={(e) => setStampOrientation(e.target.value as 'portrait' | 'landscape')}
                  className="w-full text-xs p-1.5 rounded border border-[#dfd3c0] bg-white text-[#3d2e20]"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-semibold text-[#8c745c] block mb-1">
                  Engraving Palette
                </label>
                <div className="flex gap-1">
                  {Object.keys(PALETTE_CONFIGS).map((pal) => (
                    <button
                      key={pal}
                      onClick={() => setStampPalette(pal)}
                      className={`text-[10px] px-2 py-1 rounded border flex-1 text-center font-medium transition-all ${
                        stampPalette === pal
                          ? 'ring-2 ring-[#4a6b53] border-transparent font-bold bg-[#f5ede0]'
                          : 'border-[#dfd3c0] bg-white hover:bg-[#faf6ee]'
                      }`}
                    >
                      {pal.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-[#8c745c] block mb-1">
                Custom Stamp Scene (e.g. "a heron in the sawgrass", "single giant redwood")
              </label>
              <input
                type="text"
                value={customStampScene}
                placeholder="A small framed nature scene from this place..."
                onChange={(e) => setCustomStampScene(e.target.value)}
                className="w-full text-xs p-1.5 rounded border border-[#dfd3c0] bg-white text-[#3d2e20] focus:outline-none focus:ring-1 focus:ring-[#4a6b53]"
              />
            </div>
          </div>

          {/* Interactive 3D Flip Card Container */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#735e47]">
              Live Preview: {isFlipped ? 'Back (Message & Stamp)' : 'Front (Scenic Poster)'}
            </span>
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="flex items-center gap-1.5 text-xs bg-[#e8decd] hover:bg-[#ded1bd] text-[#423120] font-semibold px-3 py-1.5 rounded-lg border border-[#cfc0aa] shadow-2xs transition-all active:scale-95 cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Flip Card</span>
            </button>
          </div>

          {/* 3D Flip Card with Inline Styles for Robustness */}
          <div className="w-full aspect-[3/2] select-none" style={{ perspective: '1200px' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* ===== FRONT SIDE ===== */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="rounded-xl overflow-hidden shadow-md border-4 border-white bg-[#1a2b20] flex flex-col justify-between"
              >
                {cardData.frontImageUrl ? (
                  <img
                    src={cardData.frontImageUrl}
                    alt={cardData.frontImageAlt || `Scenic artwork of ${activePlaceName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#273d2f] to-[#142319] text-[#c0d4c8]">
                    <ImageIcon className="h-10 w-10 mb-2 opacity-50" />
                    <p className="font-serif text-base font-medium">Front Scenic Illustration</p>
                    <p className="text-xs max-w-xs mt-1 text-[#8fa899]">
                      Will generate once the concept is agreed with Postie, or click "Generate front image".
                    </p>
                  </div>
                )}

                {/* Overlaid Lettering rendered in App */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <p className="text-[10px] tracking-widest uppercase font-semibold text-[#dfd3c0]">
                    Postcards from the Wild
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl font-extrabold tracking-wide drop-shadow-md text-[#fbf7f0]">
                    Greetings from {cardData.place || activePlaceName}
                  </h2>
                </div>
              </div>

              {/* ===== BACK SIDE ===== */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="rounded-xl shadow-md border-4 border-white bg-[#fcf8f0] p-4 md:p-6 flex flex-col justify-between overflow-hidden"
              >
                {/* Stamp & Circular Postmark Top Section */}
                <div className="flex justify-between items-start">
                  {/* Recipient Line (No street address) */}
                  <div className="text-xs font-semibold text-[#735e47] border-b border-[#dfd3c0] pb-1 w-1/2">
                    To: <span className="text-[#2c241d] font-bold">{cardData.recipientName || '_________________'}</span>
                    <span className="block text-[10px] text-[#a18a73] font-normal italic">
                      Digital dispatch only (no street address collected)
                    </span>
                  </div>

                  {/* Stamp & Circular Postmark Cluster */}
                  <div className="relative flex items-center justify-end">
                    {/* Circular Postmark (App SVG/CSS Overlay) */}
                    <div className="absolute -left-12 -top-2 w-20 h-20 rounded-full border-2 border-dashed border-[#554433]/70 flex flex-col items-center justify-center rotate-[-12deg] pointer-events-none z-10 text-[#554433]">
                      <span className="text-[7px] font-black uppercase tracking-widest text-center px-1">
                        {cardData.place || activePlaceName}
                      </span>
                      <span className="text-[8px] font-mono font-bold my-0.5">{cardData.date}</span>
                      <span className="text-[6px] tracking-widest">WILD DISPATCH</span>
                    </div>

                    {/* Stamp with Perforated Edge Simulation */}
                    <div
                      className={`p-1 bg-white shadow-2xs border border-dashed border-gray-400 ${
                        stampOrientation === 'portrait' ? 'w-22 h-28' : 'w-28 h-22'
                      } flex flex-col relative`}
                    >
                      <div
                        className={`flex-1 ${
                          PALETTE_CONFIGS[stampPalette]?.bg || 'bg-[#2d4a3e]'
                        } ${
                          PALETTE_CONFIGS[stampPalette]?.text || 'text-white'
                        } p-1 flex flex-col justify-between rounded-xs overflow-hidden relative`}
                      >
                        {/* Stamp Image (if generated) */}
                        {cardData.stampImageUrl ? (
                          <img
                            src={cardData.stampImageUrl}
                            alt="Decorative commemorative stamp artwork"
                            className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-90"
                          />
                        ) : null}

                        {/* App-Rendered Stamp Typography */}
                        <div className="relative z-10 flex justify-between items-start text-[8px] font-bold tracking-widest drop-shadow-xs">
                          <span>USA</span>
                          <span className="text-[6px] opacity-80">COMMEMORATIVE</span>
                        </div>

                        {!cardData.stampImageUrl && (
                          <p className="relative z-10 text-[7px] italic text-center leading-tight line-clamp-2 px-0.5">
                            {customStampScene || cardData.stampPrompt || 'Engraved wilderness scene'}
                          </p>
                        )}

                        <div className="relative z-10 text-center text-[7px] font-semibold uppercase tracking-wider border-t border-white/20 pt-0.5 drop-shadow-xs">
                          {cardData.place || activePlaceName}
                        </div>
                      </div>

                      <span className="text-[5px] text-[#8c745c] text-center mt-0.5 block truncate">
                        Decorative stamp • Digital
                      </span>
                    </div>
                  </div>
                </div>

                {/* Postcard Message: Editable directly on back */}
                <div className="my-auto py-2">
                  <textarea
                    value={cardData.message}
                    onChange={(e) => {
                      setCardData((c) => ({ ...c, message: e.target.value }));
                      setUserEditedSummary(true);
                    }}
                    placeholder="Your message will appear here once drafted with Postie..."
                    rows={5}
                    className="w-full bg-transparent resize-none border-none focus:outline-none focus:ring-1 focus:ring-[#ded2c1] font-serif text-xs md:text-sm text-[#382b20] leading-relaxed p-1 rounded placeholder:italic placeholder:text-[#ab9a87]"
                  />
                </div>

                {/* Footer Bar */}
                <div className="border-t border-[#ebdcc8] pt-2 flex items-center justify-between text-[10px] text-[#8c745c]">
                  <span>Postmarked at {cardData.place || activePlaceName}</span>
                  <span className="font-mono text-[9px]">Words: {wordCount} (40–90 expected)</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          MODAL 1: SYSTEM DIAGRAM (Step 4 & Repair 2)
         ========================================================================= */}
      {showDiagramModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 animate-fade-in">
          <div className="bg-[#fcf9f2] rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-[#ded2c1] shadow-2xl flex flex-col">
            <div className="p-4 border-b border-[#ded2c1] flex items-center justify-between sticky top-0 bg-[#fbf7f0] z-10">
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-[#4a6b53]" />
                <h3 className="font-serif text-lg font-bold text-[#2d4a3e]">
                  How Postie works: System Diagram
                </h3>
              </div>
              <button
                onClick={() => setShowDiagramModal(false)}
                className="p-1 rounded-md hover:bg-[#ebdcc8] text-[#5c4a38] cursor-pointer"
                aria-label="Close system diagram modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 md:p-6 space-y-4">
              <div className="w-full bg-white rounded-xl border border-[#ded2c1] p-3 overflow-x-auto">
                <svg
                  viewBox="0 0 960 580"
                  className="w-full min-w-[800px] h-auto font-sans"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <pattern id="diag-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#e5ded2" />
                  </pattern>
                  <rect width="960" height="580" fill="url(#diag-grid)" rx="10" />

                  <defs>
                    <marker
                      id="arr-main"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4a6b53" />
                    </marker>
                    <marker
                      id="arr-feedback"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b3643b" />
                    </marker>
                  </defs>

                  {/* 1. User and Chat Interface */}
                  <rect x="30" y="40" width="160" height="90" rx="8" fill="#eef5ee" stroke="#4a6b53" strokeWidth="2" />
                  <text x="110" y="70" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#2d4a3e">
                    1. User &amp; Chat Interface
                  </text>
                  <text x="110" y="92" textAnchor="middle" fontSize="10" fill="#556655">
                    Inputs: place, tone,
                  </text>
                  <text x="110" y="106" textAnchor="middle" fontSize="10" fill="#556655">
                    recipient, real memory
                  </text>

                  {/* Arrow: User -> State */}
                  <path d="M 190 85 L 255 85" stroke="#4a6b53" strokeWidth="2" markerEnd="url(#arr-main)" />
                  <text x="222" y="77" textAnchor="middle" fontSize="8" fill="#4a6b53" fontWeight="600">
                    user message
                  </text>

                  {/* 2. App Logic and State */}
                  <rect x="255" y="40" width="170" height="110" rx="8" fill="#fff7eb" stroke="#c48a3f" strokeWidth="2" />
                  <text x="340" y="65" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#7a5418">
                    2. App Logic &amp; State
                  </text>
                  <text x="340" y="85" textAnchor="middle" fontSize="9" fill="#7a5418">
                    • Active place &amp; tone
                  </text>
                  <text x="340" y="100" textAnchor="middle" fontSize="9" fill="#7a5418">
                    • Message conversation history
                  </text>
                  <text x="340" y="115" textAnchor="middle" fontSize="9" fill="#7a5418">
                    • "What Postie understood"
                  </text>
                  <text x="340" y="130" textAnchor="middle" fontSize="9" fill="#7a5418">
                    • Stamp orientation &amp; palette
                  </text>

                  {/* Role Card System Instructions Box */}
                  <rect x="500" y="20" width="200" height="60" rx="8" fill="#f4ece1" stroke="#8c6843" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="600" y="44" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#543b22">
                    System Instructions
                  </text>
                  <text x="600" y="62" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2d4a3e">
                    ROLE CARD (Unchanging)
                  </text>

                  {/* Arrow: Role Card -> Agent */}
                  <path d="M 600 80 L 600 110" stroke="#8c6843" strokeWidth="2" markerEnd="url(#arr-main)" />

                  {/* Arrow: App State -> Agent */}
                  <path d="M 425 95 L 500 145" stroke="#4a6b53" strokeWidth="2" markerEnd="url(#arr-main)" />
                  <text x="450" y="130" textAnchor="middle" fontSize="8" fill="#4a6b53">
                    context + history
                  </text>

                  {/* 3. Postie Agent (Gemini Text Model) */}
                  <rect x="500" y="115" width="200" height="100" rx="8" fill="#e8f0fe" stroke="#2b5cb8" strokeWidth="2" />
                  <text x="600" y="138" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#1b3d80">
                    3. Postie Agent
                  </text>
                  <text x="600" y="156" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1b3d80">
                    Gemini Text Model
                  </text>
                  <text x="600" y="174" textAnchor="middle" fontSize="9" fill="#395999">
                    Enforces voice, brevity, &amp; bounds
                  </text>
                  <text x="600" y="190" textAnchor="middle" fontSize="9" fill="#20458a" fontWeight="600">
                    Structured JSON Response Schema
                  </text>

                  {/* 4. Structured Agent Outputs */}
                  <rect x="500" y="255" width="200" height="105" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                  <text x="600" y="276" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#1e293b">
                    4. Agent Outputs (JSON)
                  </text>
                  <text x="600" y="294" textAnchor="middle" fontSize="9" fill="#475569">
                    • reply (chat conversation)
                  </text>
                  <text x="600" y="309" textAnchor="middle" fontSize="9" fill="#475569">
                    • draft (message, prompts, names)
                  </text>
                  <text x="600" y="324" textAnchor="middle" fontSize="9" fill="#475569">
                    • sensitive (boolean privacy flag)
                  </text>
                  <text x="600" y="339" textAnchor="middle" fontSize="9" fill="#475569">
                    • readyToGenerate (boolean)
                  </text>

                  {/* Arrow: Agent -> Output */}
                  <path d="M 600 215 L 600 255" stroke="#2b5cb8" strokeWidth="2" markerEnd="url(#arr-main)" />

                  {/* 5. Gemini Image-Generation Model */}
                  <rect x="760" y="255" width="170" height="105" rx="8" fill="#fdf2f8" stroke="#be185d" strokeWidth="2" />
                  <text x="845" y="278" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#9d174d">
                    5. Image Generator
                  </text>
                  <text x="845" y="296" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#9d174d">
                    Gemini Image Model
                  </text>
                  <text x="845" y="315" textAnchor="middle" fontSize="9" fill="#be185d">
                    • Front: scenic poster art
                  </text>
                  <text x="845" y="330" textAnchor="middle" fontSize="9" fill="#be185d">
                    • Stamp: pure nature engraving
                  </text>

                  {/* Arrow: Prompts -> Image Generator */}
                  <path d="M 700 305 L 760 305" stroke="#be185d" strokeWidth="2" markerEnd="url(#arr-main)" />
                  <text x="730" y="297" textAnchor="middle" fontSize="8" fill="#be185d">
                    prompts
                  </text>

                  {/* 6. Postcard Composer & Overlays */}
                  <rect x="500" y="405" width="200" height="110" rx="8" fill="#f5f0e6" stroke="#5c4428" strokeWidth="2" />
                  <text x="600" y="428" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#3b2b18">
                    6. Postcard Composer
                  </text>
                  <text x="600" y="446" textAnchor="middle" fontSize="9" fill="#5c4428">
                    • Overlays "Greetings from [Place]"
                  </text>
                  <text x="600" y="461" textAnchor="middle" fontSize="9" fill="#5c4428">
                    • Overlays "USA" + Place on stamp
                  </text>
                  <text x="600" y="476" textAnchor="middle" fontSize="9" fill="#5c4428">
                    • Overlays circular date postmark
                  </text>
                  <text x="600" y="491" textAnchor="middle" fontSize="9" fill="#5c4428">
                    • Perforated edge stamp simulation
                  </text>

                  {/* Arrow: Text -> Composer */}
                  <path d="M 600 360 L 600 405" stroke="#334155" strokeWidth="2" markerEnd="url(#arr-main)" />
                  {/* Arrow: Images -> Composer */}
                  <path d="M 845 360 L 845 460 L 700 460" stroke="#be185d" strokeWidth="2" markerEnd="url(#arr-main)" />

                  {/* 7. Preview & Real Export */}
                  <rect x="180" y="405" width="190" height="110" rx="8" fill="#eaf6ed" stroke="#236e37" strokeWidth="2" />
                  <text x="275" y="430" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#1b522a">
                    7. Preview &amp; Export
                  </text>
                  <text x="275" y="448" textAnchor="middle" fontSize="9" fill="#236e37">
                    • 3D flip card preview (Front/Back)
                  </text>
                  <text x="275" y="463" textAnchor="middle" fontSize="9" fill="#236e37">
                    • Direct back text inline editing
                  </text>
                  <text x="275" y="478" textAnchor="middle" fontSize="9" fill="#236e37">
                    • HTML5 1200x800 Canvas export
                  </text>
                  <text x="275" y="493" textAnchor="middle" fontSize="9" fill="#236e37">
                    • PNG file, PDF print, Clipboard
                  </text>

                  {/* Arrow: Composer -> Preview */}
                  <path d="M 500 460 L 370 460" stroke="#236e37" strokeWidth="2" markerEnd="url(#arr-main)" />

                  {/* 8. Feedback Loop */}
                  <path
                    d="M 275 405 L 275 220 L 500 180"
                    fill="none"
                    stroke="#b3643b"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                    markerEnd="url(#arr-feedback)"
                  />
                  <text x="360" y="215" textAnchor="middle" fontSize="9" fill="#b3643b" fontWeight="bold">
                    8. Feedback Loop (Revisions &amp; User Edits)
                  </text>
                </svg>
              </div>

              <p className="text-xs text-[#5c4a38] italic text-center">
                User input and application state are governed strictly by the Role Card system instructions, orchestrating the Gemini text and image models to compose, preview, and refine a two-sided digital wilderness postcard through an interactive feedback loop.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: REVIEW BEFORE YOU SHARE & DYNAMIC PRIVACY CHECK (Mod 3)
         ========================================================================= */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#fcf9f2] rounded-2xl max-w-lg w-full border border-[#ded2c1] shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#ded2c1] bg-[#fbf7f0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-[#4a6b53]" />
                <h3 className="font-serif text-lg font-bold text-[#2d4a3e]">Review Before You Share</h3>
              </div>
              <button
                onClick={() => setShowReviewModal(false)}
                className="p-1 hover:bg-[#ebdcc8] rounded text-[#5c4a38] cursor-pointer"
                aria-label="Close review modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Dynamic Sensitive Topic Notice (Triggered by agent's sensitive: true) */}
              {cardData.isSensitive && (
                <div className="p-3.5 bg-[#fef2f2] border border-[#fecaca] rounded-xl flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-[#b91c1c] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#7f1d1d] space-y-1.5">
                    <p className="font-bold">Gentle Privacy Notice (Role Card Safeguard)</p>
                    <p>
                      Digital postcards can be forwarded, screenshotted, or seen by others. Because your message touches a sensitive personal matter, would you like to keep it as written, or make a shorter, safer note?
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => setCardData((c) => ({ ...c, isSensitive: false }))}
                        className="px-2.5 py-1 bg-white border border-[#fca5a5] font-semibold rounded text-[11px] hover:bg-[#fff5f5] cursor-pointer"
                      >
                        Keep as written
                      </button>
                      <button
                        onClick={() => {
                          handleSend(
                            'Please revise this into a shorter, safer digital postcard that keeps personal matters private for now.'
                          );
                          setCardData((c) => ({ ...c, isSensitive: false }));
                        }}
                        className="px-2.5 py-1 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold rounded text-[11px] cursor-pointer"
                      >
                        Make a shorter, safer version
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic Checklist (Real verification, not always green) */}
              <div className="space-y-2.5 text-xs">
                {/* 1. Recipient check */}
                <div className="flex items-start gap-2">
                  {isRecipientMatching ? (
                    <CheckCircle className="h-4 w-4 text-[#4a6b53] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#b91c1c] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold text-[#2d4a3e]">Recipient Name Check:</span>{' '}
                    {isRecipientMatching ? (
                      <span className="text-[#3b5742]">
                        "Dear {cardData.recipientName}" matches the "To:" line.
                      </span>
                    ) : (
                      <span className="text-[#991b1b]">
                        Recipient "{cardData.recipientName || 'Unspecified'}" is not greeted in the message.
                      </span>
                    )}
                  </div>
                </div>

                {/* 2. Facts check */}
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-[#4a6b53] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#2d4a3e]">User-Provided Facts:</span>{' '}
                    <span className="text-[#5c4a38] italic">
                      {understanding.specificDetail || '(Awaiting firsthand memory or observation)'}
                    </span>
                  </div>
                </div>

                {/* 3. Word Count Check (40 to 90 words) */}
                <div className="flex items-start gap-2">
                  {isWordCountValid ? (
                    <CheckCircle className="h-4 w-4 text-[#4a6b53] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#b91c1c] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold text-[#2d4a3e]">Postcard Word Count (40–90):</span>{' '}
                    <span className={isWordCountValid ? 'text-[#3b5742]' : 'text-[#991b1b]'}>
                      {wordCount} words {isWordCountValid ? '(Postcard size)' : '(Outside 40–90 word range)'}
                    </span>
                  </div>
                </div>

                {/* 4. Stamp Integrity & Regulatory Check */}
                <div className="flex items-start gap-2">
                  {isStampFreeOfBannedElements ? (
                    <CheckCircle className="h-4 w-4 text-[#4a6b53] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#b91c1c] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold text-[#2d4a3e]">Stamp Regulatory Boundary:</span>{' '}
                    <span className={isStampFreeOfBannedElements ? 'text-[#3b5742]' : 'text-[#991b1b]'}>
                      {isStampFreeOfBannedElements
                        ? 'Decorative commemorative stamp. No price, no USPS logo, no "Forever".'
                        : 'Contains prohibited stamp elements (price or USPS text).'}
                    </span>
                  </div>
                </div>

                {/* 5. Place and Postmark Match */}
                <div className="flex items-start gap-2">
                  {isPlaceMatching ? (
                    <CheckCircle className="h-4 w-4 text-[#4a6b53] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-[#b91c1c] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold text-[#2d4a3e]">Place &amp; Postmark Match:</span>{' '}
                    <span className={isPlaceMatching ? 'text-[#3b5742]' : 'text-[#991b1b]'}>
                      {isPlaceMatching
                        ? `Postmarked for ${cardData.place || activePlaceName}`
                        : 'Postmark place does not match active location.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Real Export Actions */}
              <div className="pt-3 border-t border-[#ded2c1] flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleDownloadPNG}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#4a6b53] hover:bg-[#3b5742] text-white py-2 rounded-lg text-xs font-semibold shadow-xs cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PNG</span>
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#7a583d] hover:bg-[#63452d] text-white py-2 rounded-lg text-xs font-semibold shadow-xs cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / PDF</span>
                </button>
                <button
                  onClick={handleCopyShareImage}
                  className="flex items-center justify-center gap-1.5 bg-white border border-[#cfc0aa] text-[#423120] py-2 px-3 rounded-lg text-xs font-semibold hover:bg-[#f3ede2] cursor-pointer"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Image</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
