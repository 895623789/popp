import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedContent } from "../types.ts";

export const generateNotificationContent = async (topic: string): Promise<GeneratedContent | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `You are a marketing expert. Write a highly engaging, click-worthy push notification title (max 40 chars) and a compelling body description (max 100 chars) for the following topic: "${topic}".
    
    Requirements:
    - Use relevant emojis.
    - Be urgent and exciting.
    - No hashtags.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ["title", "description"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedContent;
    }
    return null;
  } catch (error) {
    console.error("Error generating content:", error);
    return null;
  }
};