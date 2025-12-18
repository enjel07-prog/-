
export enum WallpaperStyle {
  DREAMY = 'Dreamy & Ethereal',
  CYBERPUNK = 'Cyberpunk Neon',
  MINIMALISM = 'Modern Minimalism',
  WATERCOLOR = 'Soft Watercolor',
  PHOTOGRAPHY = 'Cinematic Photography',
  GHIBLI = 'Studio Ghibli Anime',
  PIXEL = 'Retro Pixel Art',
  ABSTRACT = 'Liquid Abstract'
}

export interface GenerationState {
  isGenerating: boolean;
  resultUrl: string | null;
  error: string | null;
  progress: string;
}

export interface PromptConfig {
  userPrompt: string;
  style: WallpaperStyle;
}
