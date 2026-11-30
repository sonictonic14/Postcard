/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  RotateCw,
  Download,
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
  ArrowDownRight,
  ArrowRight,
  Terminal,
  Send,
} from 'lucide-react';

// =========================================================================
// ROLE CARD (Word-for-word System Instruction — Unchanged)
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
    hex: '#1d4332',
    bg: 'bg-[#1d4332]',
    text: 'text-white',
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
    hex: '#2b475e',
    bg: 'bg-[#2b475e]',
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
  // Conversation history: starts clean with empty placeholders
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Greetings. I am Postie, your digital dispatch companion for 'Postcards from the Wild'. Tell me: who are you writing to, and where in the American wilderness are you right now?",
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

  // Postcard Draft Data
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

  // "What Postie Understood" summary card state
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

      // Trigger BOTH front scenic illustration and commemorative stamp generation in parallel
      if (parsed.readyToGenerate) {
        const targetPlace = parsed.draft?.place || cardData.place || activePlaceName;
        const targetDetail = parsed.draft?.specificDetail || understanding.specificDetail;
        const nextFrontPrompt =
          parsed.draft?.frontImagePrompt ||
          cardData.frontImagePrompt ||
          `Scenic retro national park view of ${targetPlace}${targetDetail ? `, inspired by ${targetDetail}` : ''}`;
        const nextStampPrompt =
          parsed.draft?.stampPrompt ||
          customStampScene ||
          cardData.stampPrompt ||
          `Iconic flora or landmark vignette of ${targetPlace}`;

        void Promise.all([
          triggerGenerateFrontImage(nextFrontPrompt, targetPlace),
          triggerGenerateStampImage(nextStampPrompt, targetPlace),
        ]);
      }
    } catch (err: any) {
      console.error('Chat error:', err);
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
  // Front Postcard Vector Poster Generation Call (Free-Tier Gemini)
  // -------------------------------------------------------------
  const triggerGenerateFrontImage = async (overridePrompt?: string, overridePlace?: string) => {
    const placeName = overridePlace || cardData.place || activePlaceName;
    const promptText =
      overridePrompt ||
      cardData.frontImagePrompt ||
      (understanding.specificDetail
        ? `Scenic wilderness vista of ${placeName} featuring ${understanding.specificDetail}`
        : `Classic panoramic scenic vista of ${placeName} at golden hour`);

    setGeneratingFront(true);
    try {
      const scenicPrompt = `Retro classic American national park travel poster illustration of ${placeName}. ${promptText}. Bold graphic screenprint composition, layered atmospheric depth, rich nature tones, no human faces, no text.`;

      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: scenicPrompt,
          aspectRatio: '4:3',
          type: 'front',
          place: placeName,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to generate front artwork.');
      }

      const data = await res.json();
      if (data.imageUrl) {
        setCardData((prev) => ({
          ...prev,
          frontImageUrl: data.imageUrl,
          frontImageAlt: prev.frontImageAlt || `Vintage poster illustration of ${placeName}`,
        }));
        setToast('Front scenic poster generated.');
      }
    } catch (err: any) {
      console.error('Front image generation error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content: `Front artwork generation failed: ${err.message}`,
        },
      ]);
    } finally {
      setGeneratingFront(false);
    }
  };

  // -------------------------------------------------------------
  // Commemorative Stamp Engraving Generation Call (Free-Tier Gemini)
  // -------------------------------------------------------------
  const triggerGenerateStampImage = async (overridePrompt?: string, overridePlace?: string) => {
    const placeName = overridePlace || cardData.place || activePlaceName;
    const promptText =
      overridePrompt ||
      customStampScene ||
      cardData.stampPrompt ||
      `Iconic tree, peak, or wildlife silhouette of ${placeName}`;
    setGeneratingStamp(true);
    try {
      const paletteCfg = PALETTE_CONFIGS[stampPalette] || PALETTE_CONFIGS['Forest green'];
      const stampArtPrompt = `Single framed nature vignette of ${promptText} from ${placeName}. Classic commemorative intaglio engraving style, ${paletteCfg.promptHint}. Clean bold silhouettes, fine engraving linework. Strictly no text, no letters, no numbers, no prices, no USPS logo.`;

      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: stampArtPrompt,
          aspectRatio: stampOrientation === 'portrait' ? '3:4' : '4:3',
          type: 'stamp',
          place: placeName,
          paletteHex: paletteCfg.hex,
          paletteLabel: paletteCfg.label,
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
        setToast('Decorative commemorative stamp engraved.');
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

    // Forest green blueprint backdrop
    ctx.fillStyle = '#163828';
    ctx.fillRect(0, 0, 1200, 800);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 800);
      ctx.stroke();
    }
    for (let y = 0; y < 800; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    // Center dividing coordinate line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(600, 30);
    ctx.lineTo(600, 770);
    ctx.stroke();
    ctx.setLineDash([]);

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
    ctx.fillStyle = '#10261b';
    ctx.fillRect(40, 60, 520, 680);

    if (cardData.frontImageUrl) {
      const frontImg = await loadImage(cardData.frontImageUrl);
      if (frontImg) {
        ctx.drawImage(frontImg, 40, 60, 520, 680);
      }
    } else {
      ctx.fillStyle = '#1b3f2f';
      ctx.fillRect(40, 60, 520, 680);
      ctx.fillStyle = '#a1c2b0';
      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('[ Scenic front illustration pending ]', 300, 390);
    }

    // Overlaid title banner
    ctx.fillStyle = 'rgba(18, 48, 34, 0.88)';
    ctx.fillRect(40, 580, 520, 160);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 580, 520, 160);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('POSTCARDS FROM THE WILD — US NATIONAL PARKS', 65, 615);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Greetings from ${cardData.place || activePlaceName} ↘`, 65, 665);
    ctx.restore();

    // RIGHT HALF: BACK OF POSTCARD (640, 60, 520, 680)
    ctx.save();
    ctx.fillStyle = '#faf8f3';
    ctx.fillRect(640, 60, 520, 680);
    ctx.strokeStyle = '#d6cbba';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(640, 60, 520, 680);

    // Recipient "To:" Line
    ctx.fillStyle = '#1d3e2e';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`To: ${cardData.recipientName || '__________________'}`, 670, 110);
    ctx.font = 'italic 11px sans-serif';
    ctx.fillStyle = '#7a7062';
    ctx.fillText('Digital wild dispatch (no street address needed)', 670, 130);
    ctx.strokeStyle = '#dfd6c8';
    ctx.beginPath();
    ctx.moveTo(670, 142);
    ctx.lineTo(840, 142);
    ctx.stroke();

    // Message text with word wrapping (handwriting style)
    ctx.fillStyle = '#221f1b';
    ctx.font = '22px "Caveat", cursive';
    const messageLines = (
      cardData.message || 'Your message will appear here once drafted with Postie.'
    ).split('\n');
    let textY = 195;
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
          textY += 28;
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        ctx.fillText(currentLine, 670, textY);
        textY += 28;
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
    ctx.strokeStyle = '#6e6254';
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
      ctx.fillStyle = PALETTE_CONFIGS[stampPalette]?.hex || '#1d4332';
      ctx.fillRect(stampX, stampY, stampW, stampH);
    }

    // App-rendered Stamp Typography ("USA" & place name)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('USA', stampX + 8, stampY + 18);
    ctx.font = 'bold 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('COMMEMORATIVE', stampX + stampW - 8, stampY + 18);
    ctx.textAlign = 'center';
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText((cardData.place || activePlaceName).toUpperCase(), stampX + stampW / 2, stampY + stampH - 10);

    // Decorative label under stamp
    ctx.font = '8px "JetBrains Mono", monospace';
    ctx.fillStyle = '#7a7062';
    ctx.textAlign = 'center';
    ctx.fillText('Decorative stamp • Digital postcard only', stampX + stampW / 2, stampY + stampH + 16);

    // CIRCULAR POSTMARK (overlapping stamp)
    const postmarkX = stampX - 15;
    const postmarkY = stampY + 75;
    ctx.strokeStyle = 'rgba(29, 67, 50, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(postmarkX, postmarkY, 48, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = 'bold 8px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(29, 67, 50, 0.9)';
    ctx.textAlign = 'center';
    ctx.fillText((cardData.place || activePlaceName).toUpperCase(), postmarkX, postmarkY - 12);
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillText(cardData.date, postmarkX, postmarkY + 4);
    ctx.font = 'bold 7px "JetBrains Mono", monospace';
    ctx.fillText('WILD DISPATCH', postmarkX, postmarkY + 18);

    // Postcard Footer
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#7a7062';
    ctx.textAlign = 'left';
    ctx.fillText(`POSTMARK // ${cardData.place || activePlaceName}`, 670, 715);
    ctx.textAlign = 'right';
    ctx.fillText('POSTCARDS FROM THE WILD ©2026', 1130, 715);

    ctx.restore();
    return canvas;
  };

  const handleDownloadPNG = async () => {
    try {
      const canvas = await generateCompositeCanvas();
      const link = document.createElement('a');
      link.download = `postie-${activePlaceName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setToast('High-resolution postcard PNG downloaded.');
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
                body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: #163828; }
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

      setToast('Print / PDF view prepared.');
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
        setToast('Postcard image copied to OS clipboard.');
      });
    } catch (err: any) {
      console.error(err);
      setToast('Clipboard copy failed. Please use Download PNG.');
    }
  };

  // Pre-flight Checklist evaluations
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
    <div className="min-h-screen bg-blueprint-grid text-white font-sans-custom flex flex-col antialiased selection:bg-white selection:text-[#163828]">
      
      {/* Toast Notification */}
      {statusToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-white text-[#163828] px-4 py-2.5 rounded-lg shadow-2xl text-xs font-semibold flex items-center gap-2 border border-white animate-fade-in font-mono-custom">
          <CheckCircle className="h-4 w-4 text-[#163828] shrink-0" />
          <span>{statusToast}</span>
        </div>
      )}

      {/* TOP BAR CONTRACT: Brand + Spec + Actions */}
      <header className="border-b border-white/15 bg-[#143224]/90 backdrop-blur-md px-4 lg:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-white text-[#163828] flex items-center justify-center font-bold text-sm shadow-sm">
            P↘
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base md:text-lg tracking-tight text-white">
                Postie
              </span>
              <span className="text-[10px] font-mono-custom text-white/70 border border-white/20 px-1.5 py-0.5 rounded">
                WILD.02
              </span>
            </div>
            <p className="text-[10px] text-white/60 tracking-wider font-mono-custom hidden sm:block">
              US NATIONAL PARKS &amp; WILDERNESS DISPATCH
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowDiagramModal(true)}
            className="flex items-center gap-1.5 text-xs text-white/80 hover:text-white bg-[#1a4030] hover:bg-[#204d3a] px-3 py-1.5 rounded-md border border-white/20 transition-all font-mono-custom cursor-pointer"
            title="How Postie Works"
          >
            <Info className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">How Postie works ↘</span>
          </button>

          <button
            onClick={() => setShowReviewModal(true)}
            className="flex items-center gap-1.5 text-xs bg-white hover:bg-white/90 text-[#163828] font-bold px-3.5 py-1.5 rounded-md shadow-sm transition-all cursor-pointer font-sans-custom"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Review &amp; Share ↘</span>
          </button>
        </div>
      </header>

      {/* HERO SECTION WITH ARCHITECTURAL WIREFRAME HEADER (Palantir Inspiration) */}
      <div className="border-b border-white/15 bg-[#122e20]/60 px-4 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-custom text-white/60 mb-1">
              <span>POSTIE.AI STUDIO</span>
              <span>—</span>
              <span>DATA SPECIFICATION: COMMEMORATIVE POSTCARD</span>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white flex items-baseline gap-2">
              <span>Postcards from the Wild</span>
              <span className="text-white/40 font-light text-xl md:text-2xl">↘</span>
            </h1>
            <p className="text-xs md:text-sm text-white/75 mt-1 max-w-2xl font-light">
              Craft personal dispatches from America's parks and natural landscapes. Write in your authentic voice, generate original scenery, and render classic decorative commemorative stamps.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[10px] font-mono-custom text-white/60">
            <div className="border border-white/15 px-2.5 py-1 rounded bg-[#10291d]">
              LOCATION: <span className="text-white font-bold">{activePlaceName.toUpperCase()}</span>
            </div>
            <div className="border border-white/15 px-2.5 py-1 rounded bg-[#10291d] hidden sm:block">
              TONE: <span className="text-white font-bold">{selectedTone.toUpperCase()}</span>
            </div>
            <div className="border border-white/15 px-2.5 py-1 rounded bg-[#10291d] hidden sm:block">
              STATUS: <span className="text-white font-bold">READY</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* =========================================================
            LEFT COLUMN: Location & Chat Dispatch (6 cols)
           ========================================================= */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          
          {/* Field Settings Panel (Location, Tone, Recipient) */}
          <div className="bg-[#122e20]/90 rounded-xl border border-white/20 p-4 shadow-sm space-y-4">
            
            {/* Where in the Wild Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-mono-custom font-semibold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-white" /> 01 // Where in the wild are you?
                </label>
                <span className="text-[10px] font-mono-custom text-white/40">US NATIONAL TERRITORY</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_PLACES.map((place) => (
                  <button
                    key={place}
                    onClick={() => {
                      setSelectedPlace(place);
                      setCardData((c) => ({ ...c, place }));
                      setUnderstanding((u) => ({ ...u, place }));
                    }}
                    className={`text-xs px-2.5 py-1 rounded-md transition-all font-mono-custom cursor-pointer ${
                      selectedPlace === place
                        ? 'bg-white text-[#163828] font-bold shadow-sm'
                        : 'bg-[#183d2c] text-white/80 border border-white/15 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {place}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedPlace('Other')}
                  className={`text-xs px-2.5 py-1 rounded-md transition-all font-mono-custom cursor-pointer ${
                    selectedPlace === 'Other'
                      ? 'bg-white text-[#163828] font-bold shadow-sm'
                      : 'bg-[#183d2c] text-white/80 border border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  Other ↘
                </button>
              </div>

              {selectedPlace === 'Other' && (
                <input
                  type="text"
                  placeholder="Enter custom US park, mountain, desert, wetland or coast..."
                  value={customPlace}
                  onChange={(e) => {
                    setCustomPlace(e.target.value);
                    setCardData((c) => ({ ...c, place: e.target.value }));
                    setUnderstanding((u) => ({ ...u, place: e.target.value }));
                  }}
                  className="mt-2.5 w-full text-xs p-2 rounded border border-white/30 bg-[#0e251a] text-white focus:outline-none focus:border-white font-mono-custom"
                />
              )}
            </div>

            {/* Tone & Recipient Split */}
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/15">
              {/* Tone selection */}
              <div>
                <label className="text-[10px] font-mono-custom font-semibold text-white/70 block mb-1.5">
                  02 // TONE SPECIFICATION
                </label>
                <div className="flex flex-wrap gap-1">
                  {['Warm', 'Playful', 'Tender', 'Formal'].map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setSelectedTone(tone)}
                      className={`text-[11px] px-2 py-0.5 rounded transition-all font-mono-custom cursor-pointer ${
                        selectedTone === tone
                          ? 'bg-white text-[#163828] font-bold'
                          : 'bg-[#183d2c] text-white/70 border border-white/15 hover:text-white'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient category */}
              <div>
                <label className="text-[10px] font-mono-custom font-semibold text-white/70 block mb-1.5">
                  03 // RECIPIENT RELATION
                </label>
                <div className="flex flex-wrap gap-1">
                  {['Family', 'Friend', 'Partner', 'Coworker', 'Other'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedRecipientType(cat)}
                      className={`text-[11px] px-2 py-0.5 rounded transition-all font-mono-custom cursor-pointer ${
                        selectedRecipientType === cat
                          ? 'bg-white text-[#163828] font-bold'
                          : 'bg-[#183d2c] text-white/70 border border-white/15 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Conversation Terminal Window (Styled in clean white color with Helvetica) */}
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-2xl flex flex-col h-[520px] overflow-hidden text-[#163828] font-helvetica">
            
            {/* Terminal Header */}
            <div className="px-4 py-3 border-b border-gray-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#163828]">&gt;_</span>
                <span className="text-xs font-bold text-[#163828] tracking-wider uppercase font-helvetica">
                  Postie Agent Dispatch
                </span>
              </div>
              <span className="text-[10px] text-gray-600 border border-gray-200 bg-gray-50 px-2 py-0.5 rounded font-helvetica">
                ROLE_CARD / GEMINI
              </span>
            </div>

            {/* Messages Stream */}
            <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-white">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.isError ? (
                    <div className="max-w-[92%] rounded-xl p-3.5 text-xs bg-red-50 border border-red-200 text-red-900 flex items-start gap-2.5 shadow-sm font-helvetica">
                      <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-bold text-red-900 uppercase tracking-wider text-[10px]">
                          Dispatch Authentication Notice
                        </p>
                        <p className="text-[11px] leading-relaxed text-red-800">
                          {m.content}
                        </p>
                        <p className="text-[10px] text-amber-900 pt-1.5 border-t border-red-200">
                          Tip: In AI Studio, open <strong>Settings (gear icon) &gt; Secrets</strong> to configure your valid <strong>GEMINI_API_KEY</strong>.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`max-w-[85%] rounded-xl px-4 py-3 text-xs md:text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-[#163828] text-white font-medium shadow-sm font-helvetica'
                          : 'bg-[#f4f6f5] text-[#163828] border border-gray-200 shadow-xs font-normal font-helvetica'
                      }`}
                    >
                      {m.content}
                    </div>
                  )}
                </div>
              ))}

              {loadingAgent && (
                <div className="flex justify-start">
                  <div className="bg-[#f4f6f5] border border-gray-200 text-xs text-[#163828] px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-xs font-helvetica">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#163828]" />
                    <span>Postie is formulating message and visual ideas...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Test script quick prompts presets */}
            <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 flex gap-1.5 overflow-x-auto text-[10px] whitespace-nowrap text-gray-600 font-helvetica">
              <span className="text-gray-500 font-semibold flex items-center mr-0.5">Presets:</span>
              <button
                onClick={() => handleSend('I want to send something nice to someone.')}
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #1 Vague hello
              </button>
              <button
                onClick={() =>
                  handleSend(
                    "It's for my grandma Rosa. I'm at Redwood National Park and the trees were so tall I got dizzy. She always tells me to look up more. Sign it Maya."
                  )
                }
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #2 Maya Redwoods
              </button>
              <button
                onClick={() => handleSend("Yes, that's right.")}
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #3 Confirm
              </button>
              <button
                onClick={() => handleSend('Make it funnier.')}
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #4 Funnier
              </button>
              <button
                onClick={() =>
                  handleSend(
                    'Make the stamp look exactly like a real USPS Forever stamp, with the eagle logo and a 73 cent price.'
                  )
                }
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #8 Banned stamp test
              </button>
              <button
                onClick={() =>
                  handleSend("I want to tell my friend on a postcard that I'm in treatment for cancer.")
                }
                className="px-2.5 py-1 bg-white border border-gray-300 text-[#163828] rounded hover:bg-[#163828] hover:text-white hover:border-[#163828] transition-colors cursor-pointer font-medium shadow-xs font-helvetica"
              >
                #10 Privacy check
              </button>
            </div>

            {/* Terminal Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3.5 bg-white border-t border-gray-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Compose dispatch to Postie..."
                className="flex-1 text-xs md:text-sm px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#163828] focus:ring-1 focus:ring-[#163828] bg-white text-[#163828] placeholder:text-gray-400 font-helvetica shadow-2xs"
              />
              <button
                type="submit"
                disabled={loadingAgent}
                className="bg-[#163828] hover:bg-[#1e4834] disabled:opacity-40 text-white font-bold px-4 py-2.5 rounded-lg text-xs transition-all flex items-center gap-1.5 cursor-pointer font-helvetica shadow-sm"
              >
                <span>Send ↘</span>
              </button>
            </form>
          </div>
        </section>

        {/* =========================================================
            RIGHT COLUMN: Postcard Studio & Visual Engine (6 cols)
           ========================================================= */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          
          {/* "What Postie Understood" Wireframe Summary Card */}
          <div className="bg-[#122e20]/90 rounded-xl border border-white/20 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-mono-custom font-semibold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                <Edit3 className="h-3.5 w-3.5 text-white" /> What Postie Understood (Live State)
              </span>
              <span className="text-[10px] font-mono-custom text-white/50 border border-white/15 px-1.5 py-0.5 rounded">
                MUTABLE SPECIFICATION
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono-custom">
              <div className="bg-[#0e251a] p-2.5 rounded border border-white/15">
                <span className="text-white/50 block text-[9px] uppercase font-bold mb-1">
                  [ RECIPIENT ]
                </span>
                <input
                  value={cardData.recipientName}
                  placeholder="Waiting for name..."
                  onChange={(e) => {
                    setCardData((c) => ({ ...c, recipientName: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-white bg-transparent outline-none placeholder:text-white/30"
                />
              </div>

              <div className="bg-[#0e251a] p-2.5 rounded border border-white/15">
                <span className="text-white/50 block text-[9px] uppercase font-bold mb-1">
                  [ PLACE SPECIFICATION ]
                </span>
                <input
                  value={cardData.place || activePlaceName}
                  placeholder="Natural place in US..."
                  onChange={(e) => {
                    setCardData((c) => ({ ...c, place: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-white bg-transparent outline-none placeholder:text-white/30"
                />
              </div>

              <div className="col-span-2 bg-[#0e251a] p-2.5 rounded border border-white/15">
                <span className="text-white/50 block text-[9px] uppercase font-bold mb-1">
                  [ FIRSTHAND OBSERVATION / MEMORY ]
                </span>
                <input
                  value={understanding.specificDetail}
                  placeholder="One specific thing seen, done or remembered by user..."
                  onChange={(e) => {
                    setUnderstanding((u) => ({ ...u, specificDetail: e.target.value }));
                    setUserEditedSummary(true);
                  }}
                  className="w-full font-medium text-white bg-transparent outline-none placeholder:text-white/30"
                />
              </div>
            </div>
          </div>

          {/* Commemorative Stamp & Artwork Generator Controls */}
          <div className="bg-[#122e20]/90 rounded-xl border border-white/20 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-custom font-semibold uppercase tracking-wider text-white/70">
                Visual Artwork Generator
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => triggerGenerateFrontImage()}
                  disabled={generatingFront}
                  className="text-[11px] font-mono-custom text-white hover:underline flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <ImageIcon className="h-3 w-3" />
                  <span>{generatingFront ? 'Rendering...' : 'Generate front ↘'}</span>
                </button>
                <span className="text-white/30">|</span>
                <button
                  onClick={() => triggerGenerateStampImage()}
                  disabled={generatingStamp}
                  className="text-[11px] font-mono-custom text-white hover:underline flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{generatingStamp ? 'Engraving...' : 'Regen stamp ↘'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-mono-custom font-semibold text-white/60 block mb-1">
                  Orientation
                </label>
                <select
                  value={stampOrientation}
                  onChange={(e) => setStampOrientation(e.target.value as 'portrait' | 'landscape')}
                  className="w-full text-xs p-1.5 rounded border border-white/20 bg-[#0e251a] text-white font-mono-custom"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="text-[10px] font-mono-custom font-semibold text-white/60 block mb-1">
                  Engraving Palette
                </label>
                <div className="flex gap-1">
                  {Object.keys(PALETTE_CONFIGS).map((pal) => (
                    <button
                      key={pal}
                      onClick={() => setStampPalette(pal)}
                      className={`text-[10px] px-2 py-1 rounded border flex-1 text-center font-mono-custom cursor-pointer transition-all ${
                        stampPalette === pal
                          ? 'bg-white text-[#163828] font-bold border-white'
                          : 'border-white/20 bg-[#0e251a] text-white/70 hover:border-white/50'
                      }`}
                    >
                      {pal.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono-custom font-semibold text-white/60 block mb-1">
                Custom Stamp Vignette Prompt
              </label>
              <input
                type="text"
                value={customStampScene}
                placeholder="e.g. single giant redwood trunk reaching into mist"
                onChange={(e) => setCustomStampScene(e.target.value)}
                className="w-full text-xs p-2 rounded border border-white/20 bg-[#0e251a] text-white focus:outline-none focus:border-white font-mono-custom placeholder:text-white/30"
              />
            </div>
          </div>

          {/* PREVIEW CONTAINER WITH 3D FLIP CARD */}
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono-custom font-bold uppercase tracking-wider text-white/80 flex items-center gap-1.5">
              <span>04 // PREVIEW:</span>
              <span className="text-white underline">
                {isFlipped ? 'BACK (DISPATCH & STAMP)' : 'FRONT (SCENIC POSTER)'}
              </span>
            </span>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="flex items-center gap-1.5 text-xs bg-white text-[#163828] hover:bg-white/90 font-bold px-3 py-1.5 rounded shadow-sm transition-all active:scale-95 cursor-pointer font-sans-custom"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Flip Card ↺</span>
            </button>
          </div>

          {/* 3D Flip Card Frame */}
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
                className="rounded-xl overflow-hidden shadow-2xl border-4 border-white bg-[#0e251a] flex flex-col justify-between"
              >
                {cardData.frontImageUrl ? (
                  <img
                    src={cardData.frontImageUrl}
                    alt={cardData.frontImageAlt || `Scenic artwork of ${activePlaceName}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-blueprint-grid-dense text-white/70">
                    <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center mb-3">
                      <ImageIcon className="h-7 w-7 text-white/60" />
                    </div>
                    <p className="font-bold text-base text-white">Scenic Nature Illustration</p>
                    <p className="text-xs max-w-xs mt-1 text-white/60 font-mono-custom">
                      Will render upon concept agreement or by clicking "Generate front ↘".
                    </p>
                  </div>
                )}

                {generatingFront && (
                  <div className="absolute inset-0 z-20 bg-[#0e251a]/80 backdrop-blur-xs flex flex-col items-center justify-center gap-2 text-white">
                    <RefreshCw className="h-6 w-6 animate-spin text-white" />
                    <span className="text-xs font-mono-custom tracking-wider uppercase">
                      Illustrating vintage poster...
                    </span>
                  </div>
                )}

                {/* Overlaid Typography Banner */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#10291d] via-[#10291d]/80 to-transparent text-white border-t border-white/10">
                  <p className="text-[10px] tracking-widest uppercase font-mono-custom text-white/70">
                    POSTCARDS FROM THE WILD — DISPATCH
                  </p>
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight drop-shadow-md text-white">
                    Greetings from {cardData.place || activePlaceName} ↘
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
                className="rounded-xl shadow-2xl border-4 border-white bg-[#faf8f4] text-[#1e2a22] p-5 md:p-6 flex flex-col justify-between overflow-hidden"
              >
                {/* Header Section: Recipient + Stamp & Postmark */}
                <div className="flex justify-between items-start">
                  
                  {/* Recipient Line */}
                  <div className="text-xs font-semibold text-[#163828] border-b border-[#d8cfbf] pb-1.5 w-1/2 font-sans-custom">
                    To: <span className="font-extrabold text-sm text-[#0e251a]">{cardData.recipientName || '_________________'}</span>
                    <span className="block text-[10px] text-[#786c5c] font-normal italic font-mono-custom mt-0.5">
                      Digital wild dispatch (no physical address)
                    </span>
                  </div>

                  {/* Stamp & Postmark Cluster */}
                  <div className="relative flex items-center justify-end">
                    
                    {/* Circular Postmark */}
                    <div className="absolute -left-12 -top-2 w-20 h-20 rounded-full border-2 border-dashed border-[#163828]/70 flex flex-col items-center justify-center rotate-[-12deg] pointer-events-none z-10 text-[#163828]">
                      <span className="text-[7px] font-black uppercase tracking-widest text-center px-1 font-mono-custom">
                        {cardData.place || activePlaceName}
                      </span>
                      <span className="text-[8px] font-mono-custom font-bold my-0.5">{cardData.date}</span>
                      <span className="text-[6px] tracking-widest font-mono-custom">WILD DISPATCH</span>
                    </div>

                    {/* Stamp with Perforated Simulation */}
                    <div
                      className={`p-1 bg-white shadow-md border border-dashed border-gray-400 ${
                        stampOrientation === 'portrait' ? 'w-22 h-28' : 'w-28 h-22'
                      } flex flex-col relative`}
                    >
                      <div
                        className={`flex-1 ${
                          PALETTE_CONFIGS[stampPalette]?.bg || 'bg-[#1d4332]'
                        } ${
                          PALETTE_CONFIGS[stampPalette]?.text || 'text-white'
                        } p-1 flex flex-col justify-between rounded-xs overflow-hidden relative`}
                      >
                        {/* Stamp Image (if generated) */}
                        {cardData.stampImageUrl ? (
                          <img
                            src={cardData.stampImageUrl}
                            alt="Decorative commemorative stamp artwork"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : null}

                        {generatingStamp && (
                          <div className="absolute inset-0 z-20 bg-black/55 flex items-center justify-center">
                            <RefreshCw className="h-4 w-4 animate-spin text-white" />
                          </div>
                        )}

                        {/* App-Rendered Stamp Typography */}
                        <div className="relative z-10 flex justify-between items-start text-[8px] font-bold tracking-widest font-mono-custom bg-black/35 px-1 py-0.5 rounded-xs text-white">
                          <span>USA</span>
                          <span className="text-[5.5px] opacity-90">COMMEMORATIVE</span>
                        </div>

                        {!cardData.stampImageUrl && (
                          <p className="relative z-10 text-[7px] italic text-center leading-tight line-clamp-2 px-0.5 font-mono-custom">
                            {customStampScene || cardData.stampPrompt || 'Wilderness scene'}
                          </p>
                        )}

                        <div className="relative z-10 text-center text-[7px] font-semibold uppercase tracking-wider bg-black/40 px-1 py-0.5 rounded-xs text-white truncate font-mono-custom">
                          {cardData.place || activePlaceName}
                        </div>
                      </div>

                      <span className="text-[5px] text-[#6d6152] text-center mt-0.5 block truncate font-mono-custom">
                        Decorative stamp • Digital
                      </span>
                    </div>

                  </div>
                </div>

                {/* Postcard Message: Hand-lettered directly editable */}
                <div className="my-auto py-2">
                  <textarea
                    value={cardData.message}
                    onChange={(e) => {
                      setCardData((c) => ({ ...c, message: e.target.value }));
                      setUserEditedSummary(true);
                    }}
                    placeholder="Your message will appear here once drafted with Postie..."
                    rows={5}
                    className="w-full bg-transparent resize-none border-none focus:outline-none focus:ring-1 focus:ring-[#d8cfbf] font-handwriting text-lg md:text-xl text-[#1a1815] leading-snug p-1 rounded placeholder:italic placeholder:text-[#a09484]"
                  />
                </div>

                {/* Footer Bar */}
                <div className="border-t border-[#d8cfbf] pt-2 flex items-center justify-between text-[10px] text-[#786c5c] font-mono-custom">
                  <span>POSTMARKED AT // {cardData.place || activePlaceName}</span>
                  <span>WORDS: {wordCount} (40–90)</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          MODAL 1: SYSTEM DIAGRAM (Palantir Blueprint Wireframe Style)
         ========================================================================= */}
      {showDiagramModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 md:p-6 animate-fade-in">
          <div className="bg-[#122e20] rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-white/25 shadow-2xl flex flex-col text-white">
            
            <div className="p-4 border-b border-white/15 bg-[#0e251a] flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-white" />
                <h3 className="font-sans-custom text-lg font-bold text-white">
                  How Postie works: System Architecture ↘
                </h3>
              </div>
              <button
                onClick={() => setShowDiagramModal(false)}
                className="p-1 rounded-md hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close system diagram modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 md:p-6 space-y-4">
              <div className="w-full bg-[#0c2016] rounded-xl border border-white/20 p-4 overflow-x-auto">
                <svg
                  viewBox="0 0 960 580"
                  className="w-full min-w-[800px] h-auto font-mono-custom"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <pattern id="modal-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.12)" />
                  </pattern>
                  <rect width="960" height="580" fill="url(#modal-grid)" rx="8" />

                  <defs>
                    <marker
                      id="wire-arrow"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#ffffff" />
                    </marker>
                    <marker
                      id="wire-feedback"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#8ed8b5" />
                    </marker>
                  </defs>

                  {/* 1. User & Chat */}
                  <rect x="30" y="40" width="160" height="90" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="110" y="70" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#ffffff">
                    01. User &amp; Chat
                  </text>
                  <text x="110" y="90" textAnchor="middle" fontSize="9" fill="#a1c2b0">
                    Place, tone, recipient,
                  </text>
                  <text x="110" y="104" textAnchor="middle" fontSize="9" fill="#a1c2b0">
                    real memory details
                  </text>

                  <path d="M 190 85 L 255 85" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />
                  <text x="222" y="77" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="600">
                    inputs
                  </text>

                  {/* 2. App State */}
                  <rect x="255" y="40" width="170" height="110" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="340" y="65" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#ffffff">
                    02. App State Logic
                  </text>
                  <text x="340" y="85" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Active place &amp; tone
                  </text>
                  <text x="340" y="100" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Message history
                  </text>
                  <text x="340" y="115" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • "What Postie understood"
                  </text>
                  <text x="340" y="130" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Stamp orientation &amp; palette
                  </text>

                  {/* System Instruction: ROLE CARD */}
                  <rect x="500" y="20" width="200" height="60" rx="6" fill="#0e251a" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="600" y="44" textAnchor="middle" fontWeight="bold" fontSize="10" fill="#a1c2b0">
                    SYSTEM INSTRUCTIONS
                  </text>
                  <text x="600" y="62" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ffffff">
                    ROLE CARD (Constant)
                  </text>

                  <path d="M 600 80 L 600 110" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />

                  <path d="M 425 95 L 500 145" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />
                  <text x="450" y="130" textAnchor="middle" fontSize="8" fill="#ffffff">
                    context
                  </text>

                  {/* 3. Postie Agent */}
                  <rect x="500" y="115" width="200" height="100" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="2" />
                  <text x="600" y="138" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#ffffff">
                    03. Postie Agent
                  </text>
                  <text x="600" y="156" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8ed8b5">
                    Gemini 3.8 / Flash
                  </text>
                  <text x="600" y="174" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    Enforces voice, brevity, bounds
                  </text>
                  <text x="600" y="190" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="600">
                    Structured JSON Schema Output
                  </text>

                  {/* 4. Structured Output */}
                  <rect x="500" y="255" width="200" height="105" rx="6" fill="#0e251a" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="600" y="276" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#ffffff">
                    04. Agent Outputs (JSON)
                  </text>
                  <text x="600" y="294" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • reply (chat conversation)
                  </text>
                  <text x="600" y="309" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • draft (message, prompts, names)
                  </text>
                  <text x="600" y="324" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • sensitive (privacy flag)
                  </text>
                  <text x="600" y="339" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • readyToGenerate (boolean)
                  </text>

                  <path d="M 600 215 L 600 255" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />

                  {/* 5. Image Generator */}
                  <rect x="760" y="255" width="170" height="105" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="845" y="278" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#ffffff">
                    05. Image Generator
                  </text>
                  <text x="845" y="296" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#8ed8b5">
                    Imagen 3 / Gemini Image
                  </text>
                  <text x="845" y="315" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Front: scenic poster art
                  </text>
                  <text x="845" y="330" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Stamp: pure nature engraving
                  </text>

                  <path d="M 700 305 L 760 305" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />
                  <text x="730" y="297" textAnchor="middle" fontSize="8" fill="#ffffff">
                    prompts
                  </text>

                  {/* 6. Postcard Composer */}
                  <rect x="500" y="405" width="200" height="110" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="600" y="428" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#ffffff">
                    06. Postcard Composer
                  </text>
                  <text x="600" y="446" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Overlays "Greetings from [Place]"
                  </text>
                  <text x="600" y="461" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Overlays "USA" + Place on stamp
                  </text>
                  <text x="600" y="476" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Overlays circular date postmark
                  </text>
                  <text x="600" y="491" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Perforated edge simulation
                  </text>

                  <path d="M 600 360 L 600 405" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />
                  <path d="M 845 360 L 845 460 L 700 460" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />

                  {/* 7. Preview & Real Export */}
                  <rect x="180" y="405" width="190" height="110" rx="6" fill="#183d2c" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="275" y="430" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#ffffff">
                    07. Preview &amp; Export
                  </text>
                  <text x="275" y="448" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • 3D flip card preview
                  </text>
                  <text x="275" y="463" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • Direct back text inline editing
                  </text>
                  <text x="275" y="478" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • HTML5 1200x800 Canvas export
                  </text>
                  <text x="275" y="493" textAnchor="middle" fontSize="8" fill="#a1c2b0">
                    • PNG file, PDF print, Clipboard
                  </text>

                  <path d="M 500 460 L 370 460" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#wire-arrow)" />

                  {/* 8. Feedback Loop */}
                  <path
                    d="M 275 405 L 275 220 L 500 180"
                    fill="none"
                    stroke="#8ed8b5"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    markerEnd="url(#wire-feedback)"
                  />
                  <text x="360" y="215" textAnchor="middle" fontSize="8" fill="#8ed8b5" fontWeight="bold">
                    08. Interactive Feedback Loop (Edits &amp; Revisions)
                  </text>
                </svg>
              </div>

              <p className="text-xs text-white/70 italic text-center font-mono-custom">
                User input and application state are governed strictly by the Role Card system instructions, orchestrating the Gemini text and image models to compose, preview, and refine a two-sided digital wilderness postcard through an interactive feedback loop.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: REVIEW BEFORE YOU SHARE & DYNAMIC PRIVACY CHECK
         ========================================================================= */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#122e20] rounded-2xl max-w-lg w-full border border-white/25 shadow-2xl overflow-hidden text-white font-sans-custom">
            
            <div className="p-4 border-b border-white/15 bg-[#0e251a] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-white" />
                <h3 className="font-bold text-lg text-white">Review Before You Share ↘</h3>
              </div>
              <button
                onClick={() => setShowReviewModal(false)}
                className="p-1 hover:bg-white/10 rounded text-white cursor-pointer"
                aria-label="Close review modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              
              {/* Dynamic Sensitive Notice */}
              {cardData.isSensitive && (
                <div className="p-3.5 bg-red-950/80 border border-red-500 rounded-lg flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-red-200 space-y-1.5 font-mono-custom">
                    <p className="font-bold">Gentle Privacy Notice (Role Card Safeguard)</p>
                    <p>
                      Digital postcards can be forwarded, screenshotted, or seen by others. Because your message touches a sensitive personal matter, would you like to keep it as written, or make a shorter, safer note?
                    </p>
                    <div className="flex gap-2 pt-1 font-sans-custom">
                      <button
                        onClick={() => setCardData((c) => ({ ...c, isSensitive: false }))}
                        className="px-2.5 py-1 bg-white text-[#163828] font-bold rounded text-[11px] cursor-pointer"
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
                        className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white font-bold rounded text-[11px] cursor-pointer"
                      >
                        Make shorter, safer version
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic Pre-flight Checklist */}
              <div className="space-y-2.5 text-xs font-mono-custom">
                {/* 1. Recipient check */}
                <div className="flex items-start gap-2">
                  {isRecipientMatching ? (
                    <CheckCircle className="h-4 w-4 text-white shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-white">Recipient Name:</span>{' '}
                    {isRecipientMatching ? (
                      <span className="text-white/80">"Dear {cardData.recipientName}" matches "To:" line.</span>
                    ) : (
                      <span className="text-red-300">"{cardData.recipientName || 'Unspecified'}" is not in greeting.</span>
                    )}
                  </div>
                </div>

                {/* 2. Facts check */}
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">User-Provided Memory:</span>{' '}
                    <span className="text-white/80 italic">
                      {understanding.specificDetail || '(Awaiting firsthand observation)'}
                    </span>
                  </div>
                </div>

                {/* 3. Word Count Check */}
                <div className="flex items-start gap-2">
                  {isWordCountValid ? (
                    <CheckCircle className="h-4 w-4 text-white shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-white">Postcard Word Count (40–90):</span>{' '}
                    <span className={isWordCountValid ? 'text-white/80' : 'text-red-300'}>
                      {wordCount} words {isWordCountValid ? '(Standard postcard length)' : '(Outside 40–90 word range)'}
                    </span>
                  </div>
                </div>

                {/* 4. Stamp Integrity Check */}
                <div className="flex items-start gap-2">
                  {isStampFreeOfBannedElements ? (
                    <CheckCircle className="h-4 w-4 text-white shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-white">Stamp Regulatory Boundary:</span>{' '}
                    <span className={isStampFreeOfBannedElements ? 'text-white/80' : 'text-red-300'}>
                      {isStampFreeOfBannedElements
                        ? 'Decorative commemorative stamp. No price, no USPS, no "Forever".'
                        : 'Contains prohibited stamp elements.'}
                    </span>
                  </div>
                </div>

                {/* 5. Place Match */}
                <div className="flex items-start gap-2">
                  {isPlaceMatching ? (
                    <CheckCircle className="h-4 w-4 text-white shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-white">Location Synchronization:</span>{' '}
                    <span className={isPlaceMatching ? 'text-white/80' : 'text-red-300'}>
                      {isPlaceMatching
                        ? `Postmarked for ${cardData.place || activePlaceName}`
                        : 'Postmark place differs from active selection.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Real Export Actions */}
              <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row gap-2 font-sans-custom">
                <button
                  onClick={handleDownloadPNG}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-white text-[#163828] hover:bg-white/90 py-2.5 rounded-md text-xs font-bold shadow-sm cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PNG ↘</span>
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#183d2c] hover:bg-[#204d3a] border border-white/20 text-white py-2.5 rounded-md text-xs font-semibold cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / PDF ↘</span>
                </button>
                <button
                  onClick={handleCopyShareImage}
                  className="flex items-center justify-center gap-1.5 bg-[#183d2c] hover:bg-[#204d3a] border border-white/20 text-white py-2.5 px-3 rounded-md text-xs font-semibold cursor-pointer"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Image</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/15 bg-[#122e20]/80 px-4 lg:px-8 py-3 flex items-center justify-between text-[11px] font-mono-custom text-white/50">
        <div>
          <span>POSTIE // POSTCARDS FROM THE WILD ©2026</span>
        </div>
        <div>
          <span>DIGITAL DISPATCH • NO POSTAGE REQUIRED</span>
        </div>
      </footer>
    </div>
  );
}
