import { NextResponse } from "next/server";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";

export async function GET() {
  try {
    const interviews = await db.select().from(MockInterview);

    const daysMap = {
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
      Sun: 0,
    };

    interviews.forEach((item) => {
      const date = new Date(item.createdAt);
      const day = date.toLocaleDateString("en-US", { weekday: "short" });

      if (daysMap[day] !== undefined) {
        daysMap[day]++;
      }
    });

    const chartData = Object.keys(daysMap).map((day) => ({
      day,
      interviews: daysMap[day],
    }));

    return NextResponse.json(chartData);
  } catch (error) {
    console.log("Chart API Error:", error);
    return NextResponse.json([]);
  }
}
