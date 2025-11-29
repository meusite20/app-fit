import { Type } from "@google/genai";

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SCANNER = 'SCANNER',
  WORKOUT = 'WORKOUT',
  DIET = 'DIET'
}

export interface MacroNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodAnalysisResult {
  foodName: string;
  macros: MacroNutrients;
  healthScore: number; // 1-10
  shortAdvice: string;
}

export interface ActivityTip {
  title: string;
  duration: string;
  difficulty: string;
  description: string;
}

export interface DietTip {
  mealTime: string;
  suggestion: string;
  calories: number;
}

// Schema definitions for Gemini
export const FoodAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    foodName: { type: Type.STRING },
    macros: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.NUMBER },
        protein: { type: Type.NUMBER },
        carbs: { type: Type.NUMBER },
        fat: { type: Type.NUMBER },
      },
    },
    healthScore: { type: Type.NUMBER, description: "Rating from 1 to 10 where 10 is healthiest" },
    shortAdvice: { type: Type.STRING, description: "A brief sentence about this food in the context of weight loss" },
  },
  required: ["foodName", "macros", "healthScore", "shortAdvice"],
};
