"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, CalendarHeart, Volume2, VolumeX, Sparkles } from "lucide-react";

interface AnniversaryCounterProps {
  senderName: string;
  receiverName: string;
  message: string;
  specialDate?: string; // YYYY-MM-DD
  imageUrl?: string;
  musicUrl?: string;
}

export default function AnniversaryCounter({
  senderName,
  receiverName,
  message,
  specialDate = "2024-02-14",
  imageUrl,
  musicUrl = "/music/romantic.mp3",
}: AnniversaryCounterProps) {
  const [opened, setOpened] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [timeTogether, setTimeTogether] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const start = new Date(specialDate).getTime();
    if (isNaN(start)) return;

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, now - start);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeTogether({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [specialDate]);

  const handleOpen = () => {
    setOpened(true);
    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#e11d48", "#f43f5e", "#fda4af"],
    });
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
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
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between bg-gradient-to-b from-rose-100 via-white to-amber-50 px-5 py-6 text-center select-none">
      <audio ref={audioRef} src={musicUrl} loop preload="auto" />

      {/* Top Bar */}
      <div className="flex w-full items-center justify-between">
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-700 shadow-sm">
          {senderName} &amp; {receiverName} ❤️
        </span>
        {opened && (
          <button
            onClick={toggleAudio}
            aria-label="Toggle Music"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur active:scale-95"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-neutral-600" />
            ) : (
              <Volume2 className="h-4 w-4 text-rose-600 animate-pulse" />
            )}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="cover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            className="my-auto flex flex-col items-center"
          >
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={handleOpen}
              className="flex h-56 w-72 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-rose-600 via-red-500 to-amber-500 p-6 text-white shadow-xl shadow-rose-200"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <CalendarHeart className="h-7 w-7 text-white" />
              </div>
              <h2 className="font-serif text-xl font-bold">
                Our Story So Far ✨
              </h2>
              <p className="mt-1 text-xs text-rose-100">
                A little timeline made for {receiverName}
              </p>
              <span className="mt-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-rose-600 shadow">
                Tap to Unlock ❤️
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="my-auto flex w-full flex-col items-center space-y-5"
          >
            {/* Live Relationship Counter */}
            <div className="w-full rounded-3xl bg-white/95 p-4 shadow-md border border-rose-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
                Together For
              </p>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {[
                  { label: "Days", value: timeTogether.days },
                  { label: "Hours", value: timeTogether.hours },
                  { label: "Mins", value: timeTogether.minutes },
                  { label: "Secs", value: timeTogether.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl bg-rose-50 py-2.5 px-1"
                  >
                    <p className="font-serif text-xl font-extrabold text-rose-600">
                      {unit.value}
                    </p>
                    <p className="text-[10px] font-medium text-neutral-500">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {imageUrl && (
              <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-1">
                <img
                  src={imageUrl}
                  alt="Couple Memory"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="w-full rounded-3xl bg-white/95 p-5 shadow-md border border-rose-100">
              <div className="mb-1.5 inline-flex items-center gap-1 text-xs font-bold text-rose-600">
                <Sparkles className="h-3.5 w-3.5" /> Every Second Counts
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-700">
                {message}
              </p>
              <p className="mt-3 text-right font-serif text-sm font-bold text-rose-600">
                — Forever yours, {senderName}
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