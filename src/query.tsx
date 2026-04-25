import model from "./gemini";

const query = async (title: string): Promise<string> => {
    try {
        const result = await model.generateContent("Write a detailed, comprehensive, and strictly professional report about " + title + ". IMPORTANT: DO NOT use any markdown symbols like #, ##, *, -, or bullet symbols. DO NOT use emojis. Write in clean, formal, professional English. Use proper headings written in ALL CAPS on their own lines (e.g., 'EXECUTIVE SUMMARY'). Separate sections and paragraphs using multiple line breaks for clear spacing. Do not use any special formatting characters or asterisks. The final output must be pure, clean plain text.");
        const response = await result.response;
        return response.text() || "";
    } catch (error) {
        console.error("Gemini API error:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
    }
};

export default query;

