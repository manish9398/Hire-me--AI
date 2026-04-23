"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

function History() {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/interview");
        const data = await res.json();
        setInterviews(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#0f172a] text-white p-10">

      <h1 className="text-3xl font-bold text-purple-400 mb-6">
        Interview History 📜
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {interviews.length === 0 ? (
          <p className="text-gray-400">No interviews found</p>
        ) : (
          interviews.map((item, index) => (
            <div
              key={index}
              className="bg-[#020617] border border-white/10 p-5 rounded-xl shadow-lg hover:scale-[1.02] transition"
            >
              <h2 className="text-lg font-semibold">
                {item.jobPosition}
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                {item.jobDescription}
              </p>

              <p className="text-gray-500 text-xs mt-2">
                Created: {item.createdAt}
              </p>

              <Link href={`/dashboard/interview/${item.mockId}`}>
                <button className="mt-4 px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition">
                  Open
                </button>
              </Link>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default History;