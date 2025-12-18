
import { GoogleGenAI } from "@google/genai";
import { WallpaperStyle } from "../types";
import { STYLE_PRESETS } from "../constants";

export const generateWallpaper = async (userPrompt: string, style: WallpaperStyle): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const selectedStyle = STYLE_PRESETS.find(s => s.id === style);
  const styleEnhancement = selectedStyle ? selectedStyle.prompt : '';
  
  const fullPrompt = `A high quality mobile smartphone wallpaper. Subject: ${userPrompt}. Style: ${styleEnhancement}. Vertical composition, stunning visuals, masterwork, 8k resolution.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: fullPrompt },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("이미지를 생성하지 못했습니다.");
  } catch (error: any) {
    console.error("Gemini Image Generation Error:", error);
    throw new Error(error.message || "서버 통신 중 오류가 발생했습니다.");
  }
};
