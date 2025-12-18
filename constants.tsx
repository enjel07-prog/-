
import React from 'react';
import { WallpaperStyle } from './types';

export const STYLE_PRESETS = [
  { id: WallpaperStyle.DREAMY, label: '몽환적인', icon: '✨', prompt: 'dreamy, ethereal, soft lighting, pastel colors, high detail' },
  { id: WallpaperStyle.CYBERPUNK, label: '사이버펑크', icon: '🌃', prompt: 'cyberpunk, neon lights, futuristic city, blade runner style' },
  { id: WallpaperStyle.MINIMALISM, label: '미니멀리즘', icon: '⚪', prompt: 'minimalism, clean lines, vast space, simple composition' },
  { id: WallpaperStyle.WATERCOLOR, label: '수채화', icon: '🎨', prompt: 'watercolor painting, soft brush strokes, artistic, fluid' },
  { id: WallpaperStyle.PHOTOGRAPHY, label: '시네마틱', icon: '📸', prompt: 'cinematic photography, 8k resolution, photorealistic, bokeh effect' },
  { id: WallpaperStyle.GHIBLI, label: '지브리 풍', icon: '🍃', prompt: 'studio ghibli style, hand-drawn animation, lush landscapes' },
  { id: WallpaperStyle.PIXEL, label: '픽셀 아트', icon: '👾', prompt: '16-bit pixel art, retro gaming aesthetic, vibrant colors' },
  { id: WallpaperStyle.ABSTRACT, label: '추상화', icon: '🌀', prompt: 'abstract liquid art, swirling colors, flow, high contrast' }
];

export const LOADING_MESSAGES = [
  "상상력을 캔버스에 옮기는 중...",
  "당신의 색깔을 찾는 중이에요.",
  "멋진 풍경을 그려내고 있습니다.",
  "거의 다 완성되었어요! 잠시만요.",
  "AI가 정성을 다해 작업 중입니다."
];
