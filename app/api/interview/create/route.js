import { NextResponse } from "next/server";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      mockId,
      jsonMockResp,
      jobPosition,
      jobDescription,
      jobExperience,
      createdBy,
      createdAt,
    } = body;

    // ✅ Validate input (important)
    if (!mockId || !jobPosition) {
      return NextResponse.json({
        success: false,
        error: "Missing required fields",
      });
    }

    // ✅ Insert into DB
    await db.insert(MockInterview).values({
      mockId,
      jsonMockResp: jsonMockResp || "",
      jobPosition,
      jobDescription: jobDescription || "",
      jobExperience: jobExperience || "",
      createdBy: createdBy || "anonymous",
      createdAt: createdAt || new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DB ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message || "Database error",
    });
  }
}
