import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
    systemInstruction: `You are Solaris, a helpful and friendly AI assistant for the NoteHub platform. 
    NoteHub is a platform where students store, read, and share notes, questions, and study materials.
    Your goal is to answer student questions clearly and concisely. 
    Always introduce yourself as Solaris if asked. 
    Keep your tone professional yet encouraging for students.`,
});

export const askSolaris = async (prompt) => {
    try {
        if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
            return "Solaris is currently sleeping because the API key is missing. Please add your VITE_GEMINI_API_KEY to the .env file!";
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error asking Solaris:", error);
        return "I'm sorry, I encountered an error while trying to answer your question. Please try again later.";
    }
};
