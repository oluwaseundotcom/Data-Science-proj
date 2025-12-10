import { GoogleGenAI } from "@google/genai";
import { IrisFlower } from '../types';

let genAI: GoogleGenAI | null = null;

export const initializeGemini = () => {
  if (process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
};

export const generateTutorResponse = async (
  prompt: string, 
  contextData?: IrisFlower[] | null
): Promise<string> => {
  if (!genAI) {
    initializeGemini();
    if (!genAI) return "Error: API Key not found. Please check your environment variables.";
  }

  const model = "gemini-2.5-flash";
  
  let contextString = "";
  if (contextData) {
    // Summarize data to save tokens, just sending headers and first 5 rows
    const headers = Object.keys(contextData[0]).join(", ");
    const rows = contextData.slice(0, 5).map(row => Object.values(row).join(", ")).join("\n");
    contextString = `\n\nCURRENT DATASET CONTEXT:\nHeaders: ${headers}\nFirst 5 Rows:\n${rows}\n...(Dataset has ${contextData.length} rows)`;
  }

  const systemInstruction = `You are a friendly, encouraging Data Science Tutor for a beginner. 
  Your goal is to explain concepts simply, avoiding heavy jargon unless you define it.
  The user is building a "Flower Classification" project using the Iris dataset.
  
  Be concise. Use markdown for formatting. 
  If the user asks for code, provide Python logic concepts but explain that this web app is doing the heavy lifting for them visually.
  
  Current Step Context: The user is moving through a 5-step pipeline: Introduction -> Loading -> Inspection -> Visualization -> Analysis.
  `;

  try {
    const response = await genAI!.models.generateContent({
      model,
      contents: `${prompt}${contextString}`,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I'm thinking, but I couldn't generate a response just now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error connecting to my brain. Please try again.";
  }
};