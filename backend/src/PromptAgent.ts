import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export class PromptAgent {
  static async getFilePrompts(userPrompt: string): Promise<{ filename: string; prompt: string }[]> {
    const model = new ChatGoogleGenerativeAI({
      apiKey: "AIzaSyAzS2tJVQKUCgEeHpCdH14PmqY4FpXyJxY",
      model: "gemini-2.0-flash",
      maxOutputTokens: 4096,
    });

    const res = await model.invoke([
      [
        "system",
        `You are a full-stack project planner.
Given a website idea, return JSON list of files with filename and description for Vue.js frontend and Node.js backend.
Example:
[
  { "filename": "frontend/src/App.vue", "prompt": "Create a Vue component for main layout" },
  { "filename": "backend/routes/api.ts", "prompt": "Create Express API to fetch posts" }
]`,
      ],
      ["human", userPrompt],
    ]);
const res1= res.content as string;
    return JSON.parse(res1.replace(/```json|```/g, "").trim());
  }
}
