import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { jobPosition, jobDescription, jobExperience } = await req.json();

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3-8b-instruct",
          temperature: 0.7,
          messages: [
            {
              role: "user",
              content: `
Generate 3 interview questions.

Role: ${jobPosition}
Tech: ${jobDescription}
Experience: ${jobExperience}

Return ONLY questions (no intro)
`,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    let text = data?.choices?.[0]?.message?.content || "";

    const questions = text
      .split("\n")
      .map((q) => q.replace(/^\d+\.?\s*/, "").trim())
      .filter((q) => q.length > 5)
      .slice(0, 3);

    return NextResponse.json({ questions });
  } catch {
    return NextResponse.json({
      questions: [
        "Explain Next.js routing",
        "SSR vs CSR?",
        "How API routes work?",
      ],
    });
  }
}
