"use client";

import React from "react";
import Link from "next/link";

export default function HowPage() {
  const steps = [
    "Create a mock interview",
    "Answer questions using voice recording",
    "AI analyzes your answers",
    "Get feedback and rating",
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-green-600">
        How It Works
      </h1>

      <p className="mt-2 text-gray-600">
        Follow these steps to complete your AI mock interview.
      </p>

      <div className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg shadow-sm"
          >
            {index + 1}️⃣ {step}
          </div>
        ))}
      </div>

      <Link href="/dashboard">
        <button className="mt-8 px-6 py-2 bg-black text-white rounded-lg">
          ← Back to Dashboard
        </button>
      </Link>
    </div>
  );
}