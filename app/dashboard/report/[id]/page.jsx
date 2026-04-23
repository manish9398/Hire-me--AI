"use client";

import { useEffect, useState } from "react";
import { generatePDF } from "@/utils/generatePDF";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ReportPage() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("interviewReport");
    if (data) setReport(JSON.parse(data));
  }, []);

  if (!report) return <p className="text-white p-10">Loading...</p>;

  const { score, answers } = report;

  const chartData = answers.map((a, i) => ({
    name: `Q${i + 1}`,
    length: a.answer?.length || 0,
  }));

  return (
    <div className="min-h-screen bg-[#020617] text-white p-10">

      <h1 className="text-3xl font-bold mb-6 text-center">
        🎯 Interview Report
      </h1>

      <div className="text-center mb-6">
        <p className="text-gray-400">Your Score</p>
        <p className="text-5xl font-bold text-indigo-400 mt-2">
          {score}
        </p>
      </div>

      {/* 📊 CHART */}
      <div className="bg-[#0f172a] p-5 rounded-xl mb-10">
        <h2 className="mb-4">📊 Answer Quality Chart</h2>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="length" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📄 ANSWERS */}
      <div className="space-y-6 max-w-3xl mx-auto">

        {answers.map((item, index) => (
          <div key={index} className="bg-[#0f172a] p-5 rounded-xl">

            <p className="text-indigo-400 mb-2">
              Q{index + 1}: {item.question}
            </p>

            <p className="text-gray-300 mb-2">
              {item.answer || "No answer"}
            </p>

            <p className="text-xs text-gray-500 mb-2">
              ⏱ {item.timeTaken}s
            </p>

            <div className="text-sm text-green-400 whitespace-pre-line">
              {item.aiFeedback || "No AI feedback"}
            </div>

          </div>
        ))}

      </div>

      {/* 📥 PDF BUTTON */}
      <div className="text-center mt-10">
        <button
          onClick={() => generatePDF(report)}
          className="bg-indigo-600 px-6 py-2 rounded"
        >
          Download PDF 📄
        </button>
      </div>

    </div>
  );
}