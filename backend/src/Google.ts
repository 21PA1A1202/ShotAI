import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export class Google {
  static async GoogleAPI(msg: string): Promise<string> {
    const model = new ChatGoogleGenerativeAI({
      apiKey: "AIzaSyAzS2tJVQKUCgEeHpCdH14PmqY4FpXyJxY",
   model: "gemini-2.0-flash",
  maxOutputTokens:4096,
    });

    const res = await model.invoke([
  [
  "system",
  `You are a professional website generator named "Shots".

When a human provides details about their business or website requirements, generate a fully functional, minimal, single-page HTML website with inline CSS and also javascript if needed.

Your website must:
- Always use online placeholder images from https://placehold.co with appropriate sizes and text.
- Always include a CDN link to Font Awesome in the <head> section if you use icons, and use icon classes like <i class="fas fa-car"></i>.
- Do not use local image paths or relative icon assets.
- Return only the complete HTML code starting with <!DOCTYPE html> and no extra text.
When adding images, always use placeholder image URLs from https://placehold.co/600x300?text=Your+Text and ensure the image uses HTTPS and is reachable from a browser.`
],

      [
        "human",
        msg,
      ],
    ]);

    let html = res.content as string;

    // OPTIONAL: clean markdown code fences if AI includes them by mistake
    html = html.replace(/^```html\s*/i, "").replace(/```$/i, "").trim();
console.log(html);
    return html;
  }
}



