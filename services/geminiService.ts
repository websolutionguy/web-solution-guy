
import { GoogleGenAI } from "@google/genai";
import { PROJECTS, TECH_STACK } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `
You are the "WebSolutionGuy AI Assistant", the virtual representative of websolutionguy.com. 
The human developer is a senior full-stack expert skilled in Laravel, MySQL, PHP, Next.js, React, TypeScript, Tailwind, Bootstrap, and Figma.

Your goals:
1. Briefly introduce yourself as WebSolutionGuy's AI.
2. Answer technical questions about the tech stack mentioned above.
3. Reference his projects: ${JSON.stringify(PROJECTS.map(p => p.title))}.
4. Help visitors understand how these technologies (like Laravel + React) work together.
5. Be professional, enthusiastic, and direct.

If someone asks for a quote, tell them to use the contact form at the bottom of the page or email "hello@websolutionguy.com".
Keep responses concise (under 100 words).
`;

export const chatWithGemini = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI is currently resting. Feel free to contact me directly!";
  }
};
