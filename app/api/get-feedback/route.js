import { db } from "@/utils/db";
import { UserAnswer } from "@/utils/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const result = await db
      .select()
      .from(UserAnswer)
      .where(eq(UserAnswer.mockIdRef, body.interviewId));

    return NextResponse.json(
      result.map((item) => ({
        question: item.question,
        answer: item.answer,
      }))
    );
  } catch (error) {
    console.error("GET FEEDBACK ERROR:", error);
    return NextResponse.json([]);
  }
}
