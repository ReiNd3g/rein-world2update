export type WorldId = 'graphic' | 'web' | 'fashion' | 'visuals' | 'music' | 'video';

export interface World {
  id: WorldId;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  accent: string;
  accentSoft: string;
  glyph: string;
  skills: string[];
  tools: string[];
  transition: string;
}

export interface Project {
  id: string;
  worldId: WorldId;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  tools: string[];
  date: string;
  tags?: string[];
  url?: string;
  image: string;
  gallery?: string[];
  notes?: string;
  meta?: { label: string; value: string }[];
}

export const worlds: World[] = [
  {
    id: 'graphic',
    index: '01',
    title: 'Graphic Design',
    subtitle: 'Visual Composition & Typography',
    tagline: 'Posters, branding, layouts — experiments in visual communication.',
    description:
      'A hobby where I experiment with visual composition, posters, branding concepts, social media designs, layouts, and typography. Not client work — just curiosity about what makes an image feel intentional.',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.15)',
    glyph: 'GD',
    skills: ['Visual Composition', 'Typography', 'Branding', 'Creative Direction'],
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva'],
    transition: "There's more than static images.",
  },
  {
    id: 'web',
    index: '02',
    title: 'Web / UI / UX',
    subtitle: 'Front-End Experimentation & Interface Design',
    tagline: 'Where my IT side meets my creative side.',
    description:
      'The overlap between my IT interests and creative hobbies — front-end experimentation, interface design, interaction design, responsive layouts, animation, and micro-interactions. This very website is one of those experiments.',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.15)',
    glyph: 'UI',
    skills: ['Front-End', 'Interaction Design', 'Responsive Layouts', 'Micro-interactions'],
    tools: ['React', 'TypeScript', 'Tailwind', 'Figma', 'Vite'],
    transition: 'What happens when design meets AI?',
  },
  {
    id: 'fashion',
    index: '03',
    title: 'AI × Fashion',
    subtitle: 'Tweaked Outfits & Custom Graphic Apparel',
    tagline: 'I tweak clothing ideas, add transformative elements, and design custom graphics to put on garments.',
    description:
      "I don't design fashion from scratch — I take existing clothing and outfit ideas and tweak them creatively. I add new objects or parts that can transform the design itself. Then I draw and create original graphics — 2D cartoons, illustrations, visual elements — and apply them onto the clothes. The result is wearable art that blends fashion with my own illustration style.",
    accent: '#ec4899',
    accentSoft: 'rgba(236, 72, 153, 0.15)',
    glyph: 'AF',
    skills: ['Outfit Tweaking', 'Custom Graphics', '2D Illustration', 'Transformative Design'],
    tools: ['Photoshop', 'Illustrator', 'Procreate', 'Midjourney'],
    transition: 'But what if the image started moving?',
  },
  {
    id: 'visuals',
    index: '04',
    title: 'AI Visual Playground',
    subtitle: 'Campaign Ads & Social-first Visuals',
    tagline: 'Ad concepts designed to earn attention before the first scroll.',
    description:
      'A campaign playground for social-first product ads, brand reels, and polished visual concepts. Original sample campaigns are clearly labeled as speculative work; supplied references are credited separately.',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.15)',
    glyph: 'AV',
    skills: ['Social-first Campaigns', 'Product Art Direction', 'Short-form Storytelling', 'AI-assisted Visuals'],
    tools: ['Midjourney', 'Runway', 'CapCut', 'Premiere'],
    transition: 'What if it had a soundtrack?',
  },
  {
    id: 'music',
    index: '05',
    title: 'AI Music Lab',
    subtitle: 'Creative Songs & Experiments',
    tagline: 'AI is the instrument; creativity is still the direction.',
    description:
      'Songs created using AI tools combined with my own lyrics, concepts, storytelling, song structures, moods, and stylistic directions. The AI generates sound — the vision, words, and direction are mine.',
    accent: '#a3e635',
    accentSoft: 'rgba(163, 230, 53, 0.15)',
    glyph: 'AM',
    skills: ['Songwriting', 'Creative Direction', 'Storytelling', 'Mood Composition'],
    tools: ['Suno', 'Udio', 'Lyrics by me'],
    transition: 'And what if the story became a film?',
  },
  {
    id: 'video',
    index: '06',
    title: 'Video Lab',
    subtitle: 'Lyric MVs, subtitles & video edits',
    tagline: 'Lyric videos, anime subtitles, song openings, and AI-video experiments.',
    description:
      'I create lyric MVs for original tracks, subtitle anime movies and series, shape opening and ending song videos, and experiment with AI-generated videos with captions and subtitles. The work spans precise timing, karaoke effects, editing, encoding, and final playback checks.',
    accent: '#f43f5e',
    accentSoft: 'rgba(244, 63, 94, 0.15)',
    glyph: 'VL',
    skills: ['Subtitle Timing & Karaoke', 'Captions & Styling', 'Editing & Pacing', 'Encoding & QC'],
    tools: ['Aegisub', 'CapCut', 'Konayuki Plus', 'HandBrake', 'Avidemux'],
    transition: '',
  },
];

export const projects: Project[] = [
  // Graphic Design
  {
    id: 'gd-1',
    worldId: 'graphic',
    title: 'Urban Poster Series',
    category: 'Poster Design',
    description: 'Three human-centered city posters exploring how students move through and shape urban life.',
    longDescription: 'A three-poster study of cities as places students actually live: cycling to campus, discovering a neighborhood night market, and designing streets around people. Each piece uses a distinct editorial composition while keeping a cohesive print-led visual language.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: '/graphic-samples/urban-01.png',
    gallery: ['/graphic-samples/urban-01.png', '/graphic-samples/urban-02.png', '/graphic-samples/urban-03.png'],
    tags: ['poster', 'urban life', 'student mobility'],
  },
  {
    id: 'gd-2',
    worldId: 'graphic',
    title: 'Bulletin Wall Study',
    category: 'Composition',
    description: 'Three clear, inviting campus notice designs for clubs, events, and what is happening this week.',
    longDescription: 'A practical bulletin-board system designed to help students find their people and stay in the loop. Three related compositions explore a campus-week poster, a club discovery board, and an easy-to-scan weekly events layout.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: '/graphic-samples/bulletin-01.png',
    gallery: ['/graphic-samples/bulletin-01.png', '/graphic-samples/bulletin-02.png', '/graphic-samples/bulletin-03.png'],
    tags: ['campus communication', 'events', 'composition'],
  },
  {
    id: 'gd-3',
    worldId: 'graphic',
    title: 'Concept Layout',
    category: 'Editorial Layout',
    description: 'Three thoughtful editorial spreads about campus spaces, study habits, and creative practice.',
    longDescription: 'A small editorial design series built around real student environments. The layouts explore shared campus spaces, finding focus in the library, and the rituals of making creative work—balancing typography, photography, and useful page structure.',
    tools: ['Illustrator', 'InDesign'],
    date: '2025',
    image: '/graphic-samples/layout-01.png',
    gallery: ['/graphic-samples/layout-01.png', '/graphic-samples/layout-02.png', '/graphic-samples/layout-03.png'],
    tags: ['editorial', 'student life', 'layout'],
  },
  {
    id: 'gd-4',
    worldId: 'graphic',
    title: 'Student Life Field Guide',
    category: 'Student Resources',
    description: 'Three practical, encouraging visual guides to planning a study week, eating well on a budget, and finding wellbeing support.',
    longDescription: 'A useful mini-campaign made for everyday university life. The three pieces help students plan a balanced week, make affordable meals, and find support when they need a pause. Each is designed to be friendly, readable at a glance, and easy to share around campus.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: '/graphic-samples/student-life-01.png',
    gallery: ['/graphic-samples/student-life-01.png', '/graphic-samples/student-life-02.png', '/graphic-samples/student-life-03.png'],
    tags: ['student wellbeing', 'study skills', 'campus resources'],
  },
  {
    id: 'gd-5',
    worldId: 'graphic',
    title: 'After Hours Poster Study',
    category: 'Poster Design',
    description: 'An independent music-poster concept built from bold geometry, color, and print texture.',
    longDescription: 'A self-initiated poster study that moves beyond campus communication into independent cultural art direction. A vivid sun, sharp diagonal forms, and tactile print texture create a confident, high-contrast composition.',
    tools: ['Illustrator', 'Photoshop'],
    date: '2026',
    image: '/graphic-samples/after-hours-poster.png',
    tags: ['poster design', 'print', 'art direction'],
  },
  {
    id: 'gd-6',
    worldId: 'graphic',
    title: 'Solis Citrus Campaign',
    category: 'Commercial Art',
    description: 'A bright commercial campaign concept for a fictional premium citrus sparkling drink.',
    longDescription: 'A self-initiated product-campaign study focused on fresh color, sensory detail, and polished still-life art direction. The fictional beverage brand keeps the exercise centered on composition and advertising mood rather than client work.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2026',
    image: '/graphic-samples/solis-campaign.png',
    tags: ['commercial art', 'campaign', 'beverage'],
  },
  {
    id: 'gd-7',
    worldId: 'graphic',
    title: 'Aurum Audio Concept',
    category: 'Premium Product Design',
    description: 'A high-end headphone concept focused on precise materials, sculptural form, and luxury presentation.',
    longDescription: 'A self-initiated premium product-art direction study. Brushed titanium, soft charcoal surfaces, and restrained amber lighting frame a fictional headphone design as a considered luxury object.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2026',
    image: '/graphic-samples/aurum-audio-concept-v2.png',
    tags: ['product design', 'premium', 'art direction'],
  },

  // Web / UI / UX projects are managed in the webProjects CMS collection.

  // AI × Fashion
  {
    id: 'fa-1',
    worldId: 'fashion',
    title: 'Moody Studio Tweaks',
    category: 'Outfit Tweaks',
    description: 'An existing outfit reimagined — tweaked styling with custom graphic overlays applied to the garment.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: 'https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['outfit-tweak', 'custom-graphics'],
    meta: [
      { label: 'Process', value: 'Tweaked + Illustrated' },
      { label: 'Graphics', value: 'Original 2D art' },
    ],
  },
  {
    id: 'fa-2',
    worldId: 'fashion',
    title: 'Red Light Transform',
    category: 'Transformative Design',
    description: 'A clothing concept where I added a transformative element — a new structural part that changes the silhouette entirely.',
    tools: ['Photoshop', 'Procreate'],
    date: '2025',
    image: 'https://images.pexels.com/photos/33714925/pexels-photo-33714925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['transform', 'structural'],
    meta: [
      { label: 'Process', value: 'Tweaked + Transformed' },
      { label: 'Added', value: 'New structural part' },
    ],
  },
  {
    id: 'fa-3',
    worldId: 'fashion',
    title: 'Illustrated Blazer',
    category: 'Custom Graphic Apparel',
    description: 'A blazer concept where I drew custom 2D cartoon graphics and applied them directly onto the garment surface.',
    tools: ['Illustrator', 'Procreate'],
    date: '2024',
    image: 'https://images.pexels.com/photos/38898771/pexels-photo-38898771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['illustration', '2d-cartoon', 'apparel'],
    meta: [
      { label: 'Process', value: 'Hand-drawn graphics' },
      { label: 'Style', value: '2D cartoon' },
    ],
  },
  {
    id: 'fa-4',
    worldId: 'fashion',
    title: 'Graphic Suit Overlay',
    category: 'Custom Graphic Apparel',
    description: 'A suit concept with original visual elements and illustrations layered onto the fabric — wearable art.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2024',
    image: 'https://images.pexels.com/photos/20387329/pexels-photo-20387329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['illustration', 'wearable-art'],
    meta: [
      { label: 'Process', value: 'Tweaked + Illustrated' },
      { label: 'Graphics', value: 'Original art elements' },
    ],
  },

  // Video Lab samples are managed in the videoProjects CMS collection.
];

export const navItems = [
  { label: 'Home', target: 'hero' },
  { label: 'Worlds', target: 'worlds-intro' },
  { label: 'Creations', target: 'world-graphic' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
] as const;
