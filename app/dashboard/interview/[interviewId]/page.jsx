"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation"; // ✅ ADDED

export default function InterviewPage() {
  const router = useRouter(); // ✅ ADDED

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [time, setTime] = useState(60);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showSaved, setShowSaved] = useState(false);

  const [finalFeedback, setFinalFeedback] = useState("");
  const [showFinal, setShowFinal] = useState(false);
  const [allAnswers, setAllAnswers] = useState([]);

  const [cameraOn, setCameraOn] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [timeTaken, setTimeTaken] = useState(0);

  const videoRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamRef = useRef(null);
  const silenceTimer = useRef(null);

  useEffect(() => {
    fetchQuestions();
    startCamera();
  }, []);

  const fetchQuestions = async () => {
    try {
      const jobPosition = localStorage.getItem("jobPosition");
      const jobDescription = localStorage.getItem("jobDescription");
      const jobExperience = localStorage.getItem("jobExperience");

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

      if (data?.questions?.length > 0) {
        setQuestions([...data.questions]);
        setCurrentQuestion(0);
      } else throw new Error();
    } catch {
      setQuestions([
        "Fallback: What is React?",
        "Fallback: Explain useState",
        "Fallback: What is Next.js?",
      ]);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;
      setCameraOn(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setCameraOn(false);
      alert("Allow camera access");
    }
  };

  const startSpeech = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (e) => {
      const result = e.results[e.results.length - 1];
      setTranscript(result[0].transcript);

      clearTimeout(silenceTimer.current);
      silenceTimer.current = setTimeout(() => {
        stopRecording();
      }, 4000);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  useEffect(() => {
    if (!recording) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - questionStartTime) / 1000);
      const remaining = 60 - elapsed;

      if (remaining <= 0) {
        stopRecording();
        setTime(0);
      } else {
        setTime(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [recording, questionStartTime]);

  const startRecording = () => {
    setTranscript("");
    setTime(60);
    setQuestionStartTime(Date.now());
    setRecording(true);
    startSpeech();
  };

  const stopRecording = () => {
    setRecording(false);
    recognitionRef.current?.stop();
    setTimeTaken(Math.floor((Date.now() - questionStartTime) / 1000));
  };

  const saveAnswer = async () => {
    await fetch("/api/save-answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: questions[currentQuestion],
        answer: transcript,
        timeTaken,
      }),
    });

    // basic feedback
    if (!transcript || transcript.length < 15) {
      setFeedback("⚠️ Answer too short");
    } else if (transcript.length < 60) {
      setFeedback("👍 Good, try adding examples");
    } else {
      setFeedback("🔥 Strong answer!");
    }

    // ✅ AI FEEDBACK (ADDED)
    let aiFeedback = "";
    try {
      const res = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: questions[currentQuestion],
          answer: transcript,
        }),
      });

      const data = await res.json();
      aiFeedback = data.feedback;
    } catch {}

    setShowSaved(true);

    setAllAnswers((prev) => [
      ...prev,
      {
        question: questions[currentQuestion],
        answer: transcript,
        timeTaken,
        aiFeedback, // ✅ ADDED
      },
    ]);

    setTimeout(() => setShowSaved(false), 2000);
  };

  const handleNext = async () => {
    await saveAnswer();

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setTranscript("");
        setFeedback("");
        setRecording(false);
      } else {
        let score = 0;

        allAnswers.forEach((a) => {
          if (a.answer.length > 60) score += 3;
          else if (a.answer.length > 20) score += 2;
          else score += 1;
        });

        // ✅ STORE REPORT IN LOCALSTORAGE
        localStorage.setItem(
          "interviewReport",
          JSON.stringify({
            score,
            answers: allAnswers,
          })
        );

        // ✅ REDIRECT TO REPORT PAGE
        router.push(`/dashboard/report/${Date.now()}`);
      }
    }, 800);
  };

  const exp = Number(localStorage.getItem("jobExperience") || 0);
  const difficulty =
    exp <= 1 ? "Easy" : exp <= 3 ? "Medium" : "Hard";

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6">

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Mock Interview</h1>
        <span className="text-red-400 font-bold">⏱ {time}s</span>
      </div>

      {questions.length > 0 && (
        <div className="w-full bg-gray-700 h-2 rounded mb-6">
          <div
            className="bg-indigo-500 h-2 rounded"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-[#0f172a] p-6 rounded-xl">
          <p className="text-green-400">
            Question {currentQuestion + 1}
          </p>

          <span className="text-xs bg-indigo-600 px-2 py-1 rounded ml-2">
            {difficulty}
          </span>

          <h2 className="mt-3">
            {questions[currentQuestion] || "Loading..."}
          </h2>

          {feedback && <p className="mt-3">{feedback}</p>}
        </div>

        <div className="flex flex-col gap-4">

          <video ref={videoRef} autoPlay muted className="h-[260px] rounded-lg" />

          <div className="flex gap-3">
            <button
              onClick={recording ? stopRecording : startRecording}
              className={`flex-1 p-2 ${
                recording ? "bg-red-600" : "bg-indigo-600"
              }`}
            >
              {recording ? "Stop" : "Record 🎤"}
            </button>

            <button
              onClick={handleNext}
              disabled={questions.length === 0}
              className={`flex-1 p-2 ${
                questions.length > 0 &&
                currentQuestion === questions.length - 1
                  ? "bg-red-600"
                  : "bg-gray-700"
              }`}
            >
              {questions.length > 0 &&
              currentQuestion === questions.length - 1
                ? "End Interview 🛑"
                : "Next →"}
            </button>
          </div>

          <div className="bg-[#0f172a] p-3 h-[120px]">
            {transcript || "Speak..."}
          </div>

          {/* ✅ QUALITY METER */}
          <div className="h-2 bg-gray-700 rounded">
            <div
              className={`h-2 rounded ${
                transcript.length < 20
                  ? "bg-red-500 w-1/4"
                  : transcript.length < 60
                  ? "bg-yellow-500 w-2/4"
                  : "bg-green-500 w-full"
              }`}
            />
          </div>

        </div>
      </div>
    </div>
  );
}