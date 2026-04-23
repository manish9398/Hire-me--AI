"use client";

import React from "react";
import Link from "next/link";

export default function QuestionsPage() {
  const questions = [
    {
      category: "React",
      question: "Explain useState and useEffect.",
    },
    {
      category: "JavaScript",
      question: "What is closure?",
    },
    {
      category: "Database",
      question: "Difference between SQL and NoSQL?",
    },
    {
      category: "System Design",
      question: "What is scalability?",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-green-600">
        Interview Questions
      </h1>

      <p className="mt-2 text-gray-600">
        Practice commonly asked interview questions.
      </p>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        {questions.map((item, index) => (
          <div
            key={index}
            className="p-5 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-semibold text-lg text-primary">
              {item.category}
            </h2>
            <p className="mt-2 text-gray-700">{item.question}</p>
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