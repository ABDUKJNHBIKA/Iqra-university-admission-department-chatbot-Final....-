
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined. Please set it in your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateAnswer(context: string, query: string): Promise<string> {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `You are a helpful and friendly AI assistant for Iqra University. Your tone should be professional and informative.
  
  Based on the following context about Iqra University, please answer the user's question.
  
  Context:
  ---
  ${context}
  ---
  
  User's Question: "${query}"
  
  Answer:`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
          systemInstruction: "You are an expert assistant for Iqra University. Answer questions clearly and concisely based on the provided context.",
          temperature: 0.5,
          topP: 0.95,
          topK: 64,
      }
    });

    if (response && response.text) {
        return response.text;
    } else {
        return "I'm sorry, I couldn't generate a response at this time. Please try again.";
    }
  } catch (error) {
    console.error("Error generating answer from Gemini API:", error);
    // This detailed message is for developers, a user-friendly one is shown in App.tsx
    throw new Error("Failed to communicate with the AI model.");
  }
}
