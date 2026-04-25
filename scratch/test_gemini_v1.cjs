const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
    // Try specifying version v1
    const genAI = new GoogleGenerativeAI("AIzaSyDfyyg17zHb-cgFADvXczCBJX0D9_wtm44");
    
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: 'v1' });
        const result = await model.generateContent("hi");
        console.log(`Success with v1 and gemini-1.5-flash`);
    } catch (e) {
        console.error(`Failed with v1:`, e.message);
    }
}

listModels();
