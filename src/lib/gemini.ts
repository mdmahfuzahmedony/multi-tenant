import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI API KEY is not in environment variables");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeWithGemini(
  text: string,
  analysisType: "summary" | "qa" | "sentiment" | "entities" | "extract",
) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompts = {
      summary: `Please provide a comprehensive summary of the following document. Include main points, key takeaways and a summary of the document, generate 5 important questions and their answers:\n\n${text}`,
      qa: `Based on the following document, generate 5 important questions and their answers:\n\n${text}`, // QA এর জন্য আলাদা প্রম্পট
      sentiment: `Analyze the sentiment and tone of the following document. Provide overall sentiment (positive, negative, or neutral) and explain the tone:\n\n${text}`, // text এড করা হয়েছে
      entities: `Extract all named entities (people, organizations, locations, dates, etc.) from the following document:\n\n${text}`, 
      extract: `Extract key information from the following document in structured format:\n\n${text}`,
    };


    const prompt = prompts[analysisType] || prompts.summary; 
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("gemini error:", error); 
    return `could not analyze for ${analysisType}`;
  }
}