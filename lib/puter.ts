import puter from '@heyputer/puter.js';

export const puterClient = puter;

export const puterChat = async (prompt: string) => {
    try {
        const response = await puter.ai.chat(prompt);
        return response;
    } catch (error) {
        console.error("Puter AI Error:", error);
        throw error;
    }
};
