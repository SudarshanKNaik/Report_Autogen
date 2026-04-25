import { GoogleGenerativeAI } from "@google/generative-ai";

async function listModels() {
    const genAI = new GoogleGenerativeAI("AIzaSyDfyyg17zHb-cgFADvXczCBJX0D9_wtm44");
    try {
        // There isn't a direct listModels in the simple SDK, but we can try to guess or use a known one.
        // Let's try gemini-1.5-flash-latest
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
        const result = await model.generateContent("test");
        console.log("Success with gemini-1.5-flash-latest");
    } catch (e) {
        console.error("Failed with gemini-1.5-flash-latest:", e.message);
    }
}

listModels();
