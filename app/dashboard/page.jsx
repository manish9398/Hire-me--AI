"use client";

import AddNewInterview from "./_components/AddNewInterview";
import ProgressChart from "./_components/ProgressChart";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    successRate: 0,
  });

  const [loading, setLoading] = useState(true);

  // 🔥 FETCH REAL DATA FROM DB
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dashboard/stats");
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.log("Stats error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-16 relative">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 blur-3xl pointer-events-none"></div>

      {/* 🔥 HEADER */}
      <div className="max-w-6xl mx-auto mb-16 relative z-10">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-4 text-lg max-w-xl">
          Practice smarter with AI-powered mock interviews and track your progress 🚀
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">

        {/* 🔥 STATS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:scale-105 transition">
            <h3 className="text-gray-400 text-sm flex items-center gap-2">
              📊 Total Interviews
            </h3>
            <p className="text-2xl font-bold mt-2">
              {loading ? "..." : stats.total}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:scale-105 transition">
            <h3 className="text-gray-400 text-sm flex items-center gap-2">
              ✅ Completed
            </h3>
            <p className="text-2xl font-bold mt-2">
              {loading ? "..." : stats.completed}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:scale-105 transition">
            <h3 className="text-gray-400 text-sm flex items-center gap-2">
              🎯 Success Rate
            </h3>
            <p className="text-2xl font-bold mt-2">
              {loading ? "..." : `${stats.successRate}%`}
            </p>
          </div>

        </div>

        {/* 🔥 ADD CHART HERE */}
        <ProgressChart />

        {/* 🔥 PROGRESS BAR */}
        <div>
          <h2 className="text-lg text-gray-400 mb-4">
            Your Progress
          </h2>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10">

            <p className="text-gray-300 mb-3">
              Interview Completion Progress
            </p>

            <div className="w-full bg-white/10 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${stats.successRate}%` }}
              ></div>
            </div>

            <p className="text-sm text-gray-400 mt-3">
              {stats.successRate}% completed
            </p>

          </div>
        </div>

        {/* 🔥 CREATE INTERVIEW */}
        <div>
          <h2 className="text-lg text-gray-400 mb-4">
            Create Interview
          </h2>

          <AddNewInterview />
        </div>

        {/* 🔥 EMPTY STATE */}
        {stats.total === 0 && !loading && (
          <p className="text-center text-gray-500 mt-10">
            No interviews yet. Start by creating your first mock interview 🚀
          </p>
        )}

      </div>
    </div>
  );
}