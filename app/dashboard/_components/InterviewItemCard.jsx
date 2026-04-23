import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React from "react";

function InterviewItemCard({ interview }) {
    const router = useRouter()
    const onStart = () => {
        router.push('/dashboard/interview/' + interview?.mockId)
    }
    const onFeedbackPress = () => {
        router.push('dashboard/interview/' + interview.mockId + '/feedback')
    }
    return (
        <div className="bg-white/5 backdrop-blur-lg p-5 rounded-xl shadow-md hover:shadow-purple-500/20 transition-all hover:-translate-y-1">

  <h2 className="text-lg font-semibold mb-1">
    {interview?.jobPosition}
  </h2>

  <p className="text-gray-400 text-sm">
    Created: {interview?.createdAt}
  </p>

  <div className="flex justify-between items-center mt-4">

    <button className="btn-slider px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20">
      Feedback
    </button>

    <button className="btn-slider px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-black font-medium">
      Start
    </button>

  </div>

</div>
    );
};

export default InterviewItemCard;