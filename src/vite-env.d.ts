/// <reference types="vite/client" />

declare module 'virtual:web-projects' {
  interface WebProject {
    slug: string;
    title: string;
    description?: string;
    body: string;
    status: 'draft' | 'published';
    order: number;
    demo: 'fragments' | 'code' | 'store' | 'cargo';
    category: string;
    period: string;
    tools: string[];
    tags: string[];
  }
  const projects: WebProject[];
  export default projects;
}

declare module 'virtual:visual-ads' {
  export interface VisualAd {
    slug: string;
    title: string;
    description?: string;
    body: string;
    status: 'draft' | 'published';
    order: number;
    projectType: 'reference' | 'concept';
    brand: string;
    category: string;
    format: string;
    creativeLine: string;
    mediaType: 'video' | 'image';
    mediaPath: string;
    image?: string;
    tags: string[];
  }
  const ads: VisualAd[];
  export default ads;
}

declare module 'virtual:music-tracks' {
  interface MusicTrack {
    slug: string;
    title: string;
    description?: string;
    body: string;
    status: 'draft' | 'published';
    order: number;
    audioPath?: string;
    credits?: string;
    coverImage?: string;
    tags: string[];
  }
  const tracks: MusicTrack[];
  export default tracks;
}

declare module 'virtual:video-projects' {
  export interface VideoProject {
    slug: string;
    title: string;
    description?: string;
    body: string;
    status: 'draft' | 'published';
    order: number;
    sourceType: 'youtube' | 'mp4';
    youtubeId?: string;
    videoUrl?: string;
    category: 'Lyric MV' | 'Anime subtitling' | 'Opening / ending' | 'AI-generated video' | 'Video sample';
    format?: string;
    tags: string[];
  }
  const projects: VideoProject[];
  export default projects;
}
