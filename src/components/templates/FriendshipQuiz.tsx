"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Trophy, Volume2, VolumeX } from "lucide-react";

interface FriendshipQuizProps {
  senderName: string;
  receiverName: string;
  message: string;
  imageUrl?: string;
  musicUrl?: string;
}

const defaultQuestions = [
  {
    q: "What is our best vibe together?",
    options: ["Late night talks 🌙", "Food & chai dates ☕", "Non-stop roasting 😂", "All of the above ✨"],
  },
  {
    q: "Who says 'Sorry' first after a fight?",
    options: ["Always me 😇", "Definitely you 🙄", "We just send memes instead 💀"],
  },
  {
    q: "How much do you value this bond?",
    options: ["100% Forever 💯", "More than biryani 🍛", "Beyond words ❤️"],
  },
];

export default function FriendshipQuiz({
  senderName,
  receiverName,
  message,
  imageUrl,
  musicUrl = "/music/lofi.mp3",
}: FriendshipQuizProps) {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [startedAudio, setStartedAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSelectOption = () => {
    if (!startedAudio && audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
      setStartedAudio(true);
    }

    if (step < defaultQuestions.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setCompleted(true);
      confetti({
        particleCount: 100,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#6366f1", "#06b6d4", "#f43f5e"],
      });
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.play().catch(() => {});
      setIsMuted(false);
    } else {
      audioRef.current.pause();
      setIsMuted(true);
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between bg-gradient-to-b from-indigo-50 via-white to-cyan-50 px-5 py-6 text-center select-none">
      <audio ref={audioRef} src={musicUrl} loop preload="auto" />

      {/* Top Pill */}
      <div className="flex w-full items-center justify-between">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          Vibe Check 🎯
        </span>
        <div className="flex items-center gap-2">
          {!completed && (
            <span className="text-xs font-bold text-neutral-400">
              {step + 1} / {defaultQuestions.length}
            </span>
          )}
          {startedAudio && (
            <button
              onClick={toggleAudio}
              aria-label="Toggle Music"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur active:scale-95"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-neutral-600" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
              )}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!completed ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="my-auto w-full rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg"
          >
            <p className="text-xs font-semibold text-indigo-500">
              Hey {receiverName}, answer this!
            </p>
            <h2 className="mt-2 font-serif text-xl font-bold text-neutral-900">
              {defaultQuestions[step].q}
            </h2>

            <div className="mt-5 space-y-2.5">
              {defaultQuestions[step].options.map((opt) => (
                <motion.button
                  key={opt}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSelectOption}
                  className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-semibold text-neutral-800 transition hover:border-indigo-400 hover:bg-indigo-50 active:bg-indigo-100"
                >
                  {opt}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-auto flex w-full flex-col items-center space-y-5"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow">
              <Trophy className="h-3.5 w-3.5" /> 100% Soulmate Vibe Match!
            </div>

            {imageUrl && (
              <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-lg -rotate-2">
                <img
                  src={imageUrl}
                  alt="Memory"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="w-full rounded-3xl border border-indigo-100 bg-white p-6 shadow-md">
              <div className="mb-1.5 inline-flex items-center gap-1 text-xs font-bold text-indigo-600">
                <Sparkles className="h-3.5 w-3.5" /> Secret Note Unlocked
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-700">
                {message}
              </p>
              <p className="mt-4 text-right font-serif text-sm font-bold text-indigo-600">
                — {senderName}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="pt-4">
        <a
          href="/"
          className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-neutral-500 shadow-sm"
        >
          Made with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> Create your own
        </a>
      </footer>
    </div>
  );
}