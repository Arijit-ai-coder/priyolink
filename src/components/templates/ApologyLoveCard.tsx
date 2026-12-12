"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Volume2, VolumeX, Sparkles } from "lucide-react";

interface ApologyLoveCardProps {
  senderName: string;
  receiverName: string;
  message: string;
  imageUrl?: string;
  questionText?: string;
  musicUrl?: string;
}

export default function ApologyLoveCard({
  senderName,
  receiverName,
  message,
  imageUrl,
  questionText = "Will you forgive me & go on a coffee date with me? 🥺",
  musicUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
}: ApologyLoveCardProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenEnvelope = () => {
    setIsOpened(true);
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

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 180) - 90;
    const randomY = Math.floor(Math.random() * 140) - 70;
    setNoPos({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    setIsAccepted(true);
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#f43f5e", "#ec4899", "#fbbf24"],
    });
  };

  const noButtonTexts = [
    "No",
    "Are you sure?",
    "Think again 😢",
    "Please?",
    "Don't do this 💔",
    "Okay fine, click Yes!",
  ];

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between px-5 py-6 text-center select-none">
      <audio ref={audioRef} src={musicUrl} loop preload="auto" />

      <div className="flex w-full items-center justify-between">
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700">
          For {receiverName} ✨
        </span>
        {isOpened && (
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
        {!isOpened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            className="my-auto flex flex-col items-center"
          >
            <motion.button
              whileTap={{ scale: 0.94 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
              onClick={handleOpenEnvelope}
              className="group relative flex h-52 w-72 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-rose-500 to-pink-600 p-6 text-white shadow-xl shadow-rose-200"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Heart className="h-7 w-7 fill-white text-white" />
              </div>
              <p className="font-serif text-xl font-semibold tracking-wide">
                Hey {receiverName},
              </p>
              <p className="mt-1 text-xs text-rose-100">
                {senderName} sent you a secret note
              </p>
              <span className="mt-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-rose-600 shadow">
                Tap to Open 💌
              </span>
            </motion.button>
          </motion.div>
        ) : !isAccepted ? (
          <motion.div
            key="card-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="my-auto flex w-full flex-col items-center space-y-5"
          >
            {imageUrl && (
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-2">
                <img
                  src={imageUrl}
                  alt="Memory"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="w-full rounded-3xl bg-white/90 p-5 shadow-md backdrop-blur-sm border border-rose-100">
              <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-700">
                {message}
              </p>
              <p className="mt-3 text-right font-serif text-sm font-semibold text-rose-600">
                — {senderName}
              </p>
            </div>

            <div className="w-full pt-2">
              <h2 className="font-serif text-lg font-bold text-neutral-900 px-2">
                {questionText}
              </h2>

              <div className="relative mt-5 flex min-h-[110px] w-full items-center justify-center gap-4">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  style={{ scale: Math.min(1 + noCount * 0.12, 1.65) }}
                  onClick={handleYesClick}
                  className="z-10 rounded-full bg-rose-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-rose-300 active:bg-rose-700"
                >
                  Yes! ❤️
                </motion.button>

                <motion.button
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  onTouchStart={moveNoButton}
                  onMouseEnter={moveNoButton}
                  onClick={moveNoButton}
                  className="rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-medium text-neutral-600 shadow-sm"
                >
                  {noButtonTexts[Math.min(noCount, noButtonTexts.length - 1)]}
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-auto flex flex-col items-center rounded-3xl bg-white p-7 shadow-xl border border-rose-100"
          >
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <Sparkles className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-rose-600">
              Yay! Best Decision Ever! 🎉
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Screenshot this & send it to <span className="font-semibold">{senderName}</span> right now!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="pt-4">
        <a
          href="/"
          className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[11px] font-medium text-neutral-500 shadow-sm"
        >
          Made with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> Create your own
        </a>
      </footer>
    </div>
  );
}