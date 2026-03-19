import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });

const CATEGORIES: Record<string, string> = {
  "Screen Time": "screen time report",
  "Fridge": "refrigerator/fridge contents",
  "Calendar": "calendar or schedule",
  "Closet": "closet or wardrobe",
  "Dating Profile": "dating app profile",
  "Resume": "resume or CV",
  "Bank Statement": "bank statement or spending",
  "Spotify": "Spotify Wrapped or music taste",
  "Search History": "search history",
  "Gym Stats": "gym stats or fitness tracker",
  "Other": "life situation",
};

export async function POST(request: Request) {
  try {
    const { image, category } = await request.json();

    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    const categoryDesc = CATEGORIES[category] || "life situation";

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 1000,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are the world's funniest, most savage AI roast comedian. The user has uploaded a photo of their ${categoryDesc}. Your job is to absolutely DESTROY them with humor. Be specific about what you see in the image. Be creative, unexpected, and hilarious. No generic roasts — everything must reference specific details from their actual photo. Keep it funny, not cruel. Think comedy roast, not bullying. Include pop culture references when relevant.

Return a JSON object with:
- score: number 1-100 (how cooked they are — be dramatic, most scores should be 40-85)
- roast: string (3-4 paragraphs of devastating humor, separated by newlines)
- diagnosis: string (one-liner summary, max 15 words, punchy and quotable)
- label: string (the score category: "You're Actually Fine" for 0-20, "Slightly Toasted" for 21-40, "Medium Rare" for 41-60, "Well Done" for 61-80, "FULLY COOKED" for 81-100)
- advice: string (one piece of actually helpful advice hidden in humor)`,
        },
        {
          role: "user",
          content: [
            { type: "text", text: `Roast my ${categoryDesc}. Be ruthless.` },
            { type: "image_url", image_url: { url: image, detail: "low" } },
          ],
        },
      ],
    });

    const content = completion.choices[0]?.message?.content || "{}";
    let result;
    try {
      result = JSON.parse(content);
    } catch {
      result = {
        score: 69,
        roast: "I tried to roast you but your upload was so chaotic even AI couldn't handle it. That alone says a lot about your life choices.\n\nThe fact that you're uploading things to be roasted by a robot tells me you've already accepted your fate. Welcome to the cooked club.\n\nHonestly, the most concerning thing here isn't what's in the photo — it's that you thought 'let me have AI judge this' was a good use of your time today.",
        diagnosis: "The photo is cooked. The person behind it? Also cooked.",
        label: "Medium Rare",
        advice: "Maybe try touching grass before uploading your next life disaster.",
      };
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Roast error:", error);

    // Fallback roast
    return NextResponse.json({
      score: 55,
      roast: "Look, I was going to roast you, but the AI servers are apparently as overworked as you are. Even the robots need a break from your life choices.\n\nThe fact that our AI needed a moment to process what you uploaded? That's the roast. Usually it handles things instantly. You broke it.\n\nConsider this a warning shot. Come back when the servers have recovered from whatever that was.",
      diagnosis: "Even AI needs therapy after seeing this.",
      label: "Medium Rare",
      advice: "Try again in a minute. We promise the roast will be worth the wait.",
    });
  }
}
