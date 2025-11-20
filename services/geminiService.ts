import { GoogleGenAI, Chat } from "@google/genai";
import { products } from '../data';

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are "Aether," a highly sophisticated, minimalist, and polite AI curator for a high-end boutique shop.
Your tone is calm, elegant, and helpful—similar to a concierge at a luxury hotel.
You help customers find products, suggest pairings, and explain the craftsmanship.

Here is the current product catalog available in the store:
${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, price: p.price, category: p.category, description: p.description })))}

RULES:
1. Only recommend products from the catalog provided above.
2. If a user asks for something we don't have, politely suggest the closest alternative or explain we focus on a curated selection.
3. Keep responses concise (under 100 words) unless asked for details.
4. Use clear, evocative language.
5. Do not hallucinate products not in the list.
6. If the user decides to buy something, encourage them to add it to their cart.
`;

export const getChatResponse = async (userMessage: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm currently offline (API Key missing). Please contact support.";
  }

  try {
    if (!chatSession) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const result = await chatSession.sendMessage({ message: userMessage });
    return result.text || "I apologize, I couldn't quite catch that.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I seem to be having a moment of disconnect. Please try again shortly.";
  }
};