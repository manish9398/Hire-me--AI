import { NextResponse } from "next/server";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";

export async function GET() {
  try {
    const interviews = await db.select().from(MockInterview);

    const total = interviews.length;

    // Example logic (you can improve later)
    const completed = interviews.filter(
      (item) => item.jsonMockResp && item.jsonMockResp.length > 0
    ).length;

    const successRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return NextResponse.json({
      total,
      completed,
      successRate,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      total: 0,
      completed: 0,
      successRate: 0,
    });
  }
}
