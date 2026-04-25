const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
    const genAI = new GoogleGenerativeAI("AIzaSyDfyyg17zHb-cgFADvXczCBJX0D9_wtm44");
    const models = ["gemini-1.5-flash", "gemini-1.5-flash-latest", "gemini-pro", "gemini-1.0-pro"];
    
    for (const modelName of models) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("hi");
            console.log(`Success with ${modelName}`);
            return modelName;
        } catch (e) {
            console.error(`Failed with ${modelName}:`, e.message);
        }
    }
}

listModels();
