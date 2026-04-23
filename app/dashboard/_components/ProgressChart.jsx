"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";

export default function ProgressChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchChart = async () => {
      try {
        const res = await fetch("/api/dashboard/chart");
        const result = await res.json();
        setData(result);
      } catch (err) {
        console.log("Chart error:", err);
      }
    };

    fetchChart();
  }, []);

  return (
    <div className="p-6 rounded-xl bg-white/5 border border-white/10">
      <h3 className="text-gray-300 mb-4">📊 Weekly Progress</h3>
  
      {/* ✅ FIXED HEIGHT */}
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="interviews"
              stroke="#8b5cf6"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}