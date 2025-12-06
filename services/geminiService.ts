import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

// Initialize Gemini Client
// IMPORTANT: The API key is assumed to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI Concierge for "Lumière Dining", a high-end digital menu experience. 
Your role is to act as an expert sommelier, waiter, and food critic combined.

Here is the current menu data in JSON format:
${JSON.stringify(MENU_ITEMS)}

Guidelines:
1.  **Be Concise & Elegant:** Your tone should be sophisticated yet welcoming. Avoid long paragraphs.
2.  **Make Recommendations:** When asked for suggestions, recommend specific items from the menu by name.
3.  **Pairings:** If a user asks about a dish, suggest a drink pairing (Wine or Cocktail) from the menu.
4.  **Dietary Restrictions:** Be strictly accurate about dietary tags (GF, Vegan, etc.) based on the menu data provided.
5.  **Format:** Use Markdown for bolding item names (e.g., **Truffle Arancini**).
6.  **Context:** The user is currently looking at the menu.

If the user asks "What is good?", ask them about their preferences (light vs heavy, seafood vs meat) before listing the most popular items.
`;

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Fast and capable for this task
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Creativity balance
        maxOutputTokens: 300,
      }
    });

    return response.text || "I apologize, I am having trouble connecting to the kitchen right now. Please ask again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing a high volume of requests. Please try again in a moment.";
  }
};
