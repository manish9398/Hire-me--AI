"use client";

import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import InterviewItemCard from "./InterviewItemCard";
import { useRouter } from "next/navigation";

function InterviewList() {
  const { user } = useUser();
  const router = useRouter(); // ✅ FIXED

  const [interviewList, setInterviewList] = useState([]);

  useEffect(() => {
    if (user) {
      GetInterviewList();
    }
  }, [user]);

  const GetInterviewList = async () => {
    try {
      const res = await fetch("/api/interview");
      const data = await res.json();

      console.log("Interview Data:", data);

      setInterviewList(data);
    } catch (error) {
      console.error("Error fetching interviews:", error);
    }
  };

  return (
    <div>
      <h2 className="text-lg text-gray-400 mb-6">
        Previous Mock Interviews
      </h2>

      {interviewList?.length > 0 ? (
        <div className="space-y-6">

          {interviewList.map((interview, index) => (

            <div
              key={index}
              className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-purple-500/10 to-indigo-500/10 hover:from-purple-500/40 hover:to-indigo-500/40 transition duration-300"
            >
              {/* glow */}
              <div className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-30 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500"></div>

              <div className="relative bg-[#020617]/80 backdrop-blur-xl rounded-2xl p-6 flex justify-between items-center border border-white/10">

                {/* LEFT SIDE */}
                <div>
                  <h3 className="text-lg font-semibold capitalize">
                    {interview.jobPosition}
                  </h3>

                  <p className="text-gray-400 text-sm mt-1">
                    Created: {interview.createdAt}
                  </p>

                  {/* ✅ FEEDBACK BUTTON WORKING */}
                  <button
                    onClick={() =>
                      router.push(`/dashboard/interview/${interview.mockId}`)
                    }
                    className="mt-3 px-4 py-1 rounded-md bg-gray-700 hover:bg-gray-600 text-sm"
                  >
                    Feedback
                  </button>
                </div>

              </div>
            </div>

          ))}

        </div>
      ) : (
        <p className="text-gray-400">No Interviews Found</p>
      )}
    </div>
  );
}

export default InterviewList;