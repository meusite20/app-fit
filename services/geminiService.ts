import { GoogleGenAI, Type } from "@google/genai";
import { FoodAnalysisResult, FoodAnalysisSchema, ActivityTip, DietTip } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const analyzeFoodImage = async (base64Image: string): Promise<FoodAnalysisResult> => {
  try {
    // Remove header if present (data:image/jpeg;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: "Analise este alimento. Identifique-o e forneça uma estimativa nutricional aproximada. Responda em Português.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: FoodAnalysisSchema,
        systemInstruction: "Você é um nutricionista especialista em emagrecimento. Seja preciso nas estimativas de calorias.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as FoodAnalysisResult;
    }
    throw new Error("Não foi possível analisar a imagem.");
  } catch (error) {
    console.error("Erro na análise de imagem:", error);
    throw error;
  }
};

export const generateWorkoutPlan = async (level: string = 'iniciante'): Promise<ActivityTip[]> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Crie 3 sugestões de exercícios físicos para emagrecimento para nível ${level}. Responda em JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            duration: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            description: { type: Type.STRING },
          },
        },
      },
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as ActivityTip[];
  }
  return [];
};

export const generateDietTips = async (): Promise<DietTip[]> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: "Crie um plano alimentar simples de 3 refeições principais focado em emagrecimento saudável (café, almoço, jantar).",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            mealTime: { type: Type.STRING },
            suggestion: { type: Type.STRING },
            calories: { type: Type.NUMBER },
          },
        },
      },
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as DietTip[];
  }
  return [];
};
