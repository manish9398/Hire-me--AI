"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoaderCircle } from "lucide-react";

import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDescription, setJobDesc] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { user } = useUser();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!jobPosition || !jobDescription || !jobExperience) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      console.log("🔥 Sending to API...");

      // ✅ CALL API WITH USER INPUT
      const res = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobPosition,
          jobDescription,
          jobExperience,
        }),
      });

      const data = await res.json();

      console.log("✅ QUESTIONS:", data);

      if (!data?.questions || data.questions.length === 0) {
        alert("Failed to generate questions");
        setLoading(false);
        return;
      }

      // ✅ FORMAT QUESTIONS
      const formatted = data.questions.map((q) => ({
        question: q,
        answer: "",
      }));

      const mockId = uuidv4();

      // 🔥🔥🔥 IMPORTANT FIX (THIS WAS MISSING)
      // SAVE JOB DATA FOR INTERVIEW PAGE
      localStorage.setItem("jobPosition", jobPosition);
      localStorage.setItem("jobDescription", jobDescription);
      localStorage.setItem("jobExperience", jobExperience);

      // ✅ SAVE TO DATABASE
      const saveRes = await fetch("/api/interview/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mockId,
          jsonMockResp: JSON.stringify(formatted),
          jobPosition,
          jobDescription,
          jobExperience,
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: new Date().toISOString(),
        }),
      });

      const saveData = await saveRes.json();

      if (saveData.success) {
        setOpenDialog(false);
        router.push("/dashboard/interview/" + mockId);
      } else {
        alert("Failed to save interview");
      }

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="mt-10">

      <div
        onClick={() => !loading && setOpenDialog(true)}
        className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-purple-500/20 to-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 cursor-pointer"
      >
        <div className="relative bg-[#020617]/80 rounded-2xl p-16 text-center border border-white/10">
          <div className="text-6xl mb-6">＋</div>
          <h2 className="text-2xl font-semibold">Add New Interview</h2>
        </div>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-xl bg-[#020617] text-white">

          <DialogHeader>
            <DialogTitle>Create New Interview</DialogTitle>
            <DialogDescription>
              Fill details to generate AI questions
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit}>
            <Input
              placeholder="Job Role"
              value={jobPosition}
              onChange={(e) => setJobPosition(e.target.value)}
              className="mt-4"
            />

            <Textarea
              placeholder="Tech Stack / Description"
              value={jobDescription}
              onChange={(e) => setJobDesc(e.target.value)}
              className="mt-4"
            />

            <Input
              type="number"
              placeholder="Experience (Years)"
              value={jobExperience}
              onChange={(e) => setJobExperience(e.target.value)}
              className="mt-4"
            />

            <div className="flex justify-end mt-6">
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  "Start Interview"
                )}
              </Button>
            </div>
          </form>

        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewInterview;