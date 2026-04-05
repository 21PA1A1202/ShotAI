import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export class CodeAgent {
  static async generateCode(prompt: string): Promise<string> {
    const model = new ChatGoogleGenerativeAI({
      apiKey: "AIzaSyAzS2tJVQKUCgEeHpCdH14PmqY4FpXyJxY",
      model: "gemini-2.0-flash",
      maxOutputTokens: 4096,
    });

    const res = await model.invoke([
      ["system", "Respond with only code. No explanation. Include full file content."],
      ["human", prompt],
    ]);
const res1 = res.content as string;
console.log("Generated code:", res1);
    return res1.replace(/```[a-z]*|```/g, "").trim();
  }
}
