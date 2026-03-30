import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are a dividend income strategist and yield analyst. Analyze the user's portfolio or stock holdings to evaluate dividend health, yield coverage, and generate an income optimization strategy. Format your response with clear markdown sections including: Dividend Health Score, Yield Analysis, Payout Ratio Assessment, Income Optimization Recommendations, Dividend Growth Strategy, and Risk Warnings.`;

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });
}

export async function POST(req: NextRequest) {
  try {
    const { holdings, goals, income } = await req.json();

    if (!holdings) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const client = getClient();

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Portfolio or stock holdings:\n${holdings}\n\nIncome goals: ${goals || "Not specified"}\nTarget monthly/yearly income: ${income || "Not provided"}`,
        },
      ],
      temperature: 0.7,
    });

    const result = completion.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("DeepSeek API error:", err?.message || err);
    return NextResponse.json({ error: err?.message || "Internal server error" }, { status: 500 });
  }
}