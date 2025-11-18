import { GoogleGenAI, ChatSession } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const createChatSession = async (): Promise<ChatSession> => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "You are a helpful teaching assistant for a university-level 'Architecture & Spatial Design' course. Keep answers concise, friendly, and relevant to design students. Encourage them. If asked about technical details, explain them simply.",
    },
  });
};

export const sendMessageToGemini = async (chatSession: ChatSession, message: string): Promise<string> => {
  try {
    const response = await chatSession.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the server right now.";
  }
};
