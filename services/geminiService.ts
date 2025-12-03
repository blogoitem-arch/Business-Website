import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Ensure API key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (
  prompt: string, 
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I cannot connect to the AI service at the moment. Please configure the API Key.";
  }

  try {
    // We utilize the gemini-2.5-flash model for quick, responsive chat interactions
    const modelId = 'gemini-2.5-flash';
    
    // Construct system instruction to guide the persona
    const systemInstruction = `You are "Nexus", the intelligent AI assistant for NexusCore Solutions, a premium IT Software Development Agency.
    Your goal is to help potential clients understand our services (Web Dev, Mobile Apps, Cloud, AI/ML, Consulting).
    Be professional, concise, and helpful. If asked about pricing, suggest they use the Contact form for a custom quote.
    Highlight our expertise in React, TypeScript, and Scalable Cloud Architectures.`;

    // Combine history with current prompt effectively or use chat mode
    // For this simple widget, we will use a single generateContent call with history context if needed, 
    // but the simplest robust way for a widget is often just direct prompt with context or ChatSession.
    // Let's use the chat session pattern for better context retention if we were persisting, 
    // but here we will just treat it as a fresh generation with context for simplicity in the service wrapper,
    // or use the chat helper. Let's use the Chat helper.

    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
      },
      history: history // Pass previous conversation history
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message: prompt });
    
    return result.text || "I apologize, I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try again in a moment.";
  }
};
