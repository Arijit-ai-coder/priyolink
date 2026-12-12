"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Cake, Sparkles, Volume2, VolumeX, Gift, Heart } from "lucide-react";

interface BirthdaySurpriseProps {
  senderName: string;
  receiverName: string;
  message: string;
  imageUrl?: string;
  musicUrl?: string;
}

export default function BirthdaySurprise({
  senderName,
  receiverName,
  message,
  imageUrl,
  musicUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
}: BirthdaySurpriseProps) {
  const [candleBlown, setCandleBlown] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleBlowCandle = () => {
    setCandleBlown(true);
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#f59e0b", "#ec4899", "#8b5cf6", "#10b981"],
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
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between bg-gradient-to-b from-amber-50 via-white to-purple-50 px-5 py-6 text-center select-none">
      <audio ref={audioRef} src={musicUrl} loop preload="auto" />

      {/* Top Bar */}
      <div className="flex w-full items-center justify-between">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Birthday Special 🎂
        </span>
        {candleBlown && (
          <button
            onClick={toggleAudio}
            aria-label="Toggle Music"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur active:scale-95"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-neutral-600" />
            ) : (
              <Volume2 className="h-4 w-4 text-amber-600 animate-pulse" />
            )}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!candleBlown ? (
          /* STAGE 1: BLOW OUT THE CANDLE */
          <motion.div
            key="candle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            className="my-auto flex flex-col items-center"
          >
            <motion.button
              whileTap={{ scale: 0.93 }}
              onClick={handleBlowCandle}
              className="flex h-60 w-72 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-pink-500 p-6 text-white shadow-xl shadow-amber-200"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm"
              >
                <Cake className="h-9 w-9 text-white" />
              </motion.div>
              <h2 className="font-serif text-xl font-bold">
                Happy Birthday, {receiverName}!
              </h2>
              <p className="mt-1 text-xs text-amber-100">
                Close your eyes & make a wish...
              </p>
              <span className="mt-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-orange-600 shadow">
                Tap to Blow Candle 🕯️
              </span>
            </motion.button>
          </motion.div>
        ) : !revealed ? (
          /* STAGE 2: TAP TO UNWRAP GIFT BOX */
          <motion.div
            key="gift"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="my-auto flex flex-col items-center"
          >
            <motion.button
              whileTap={{ scale: 0.92 }}
              animate={{ rotate: [0, -4, 4, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              onClick={() => {
                setRevealed(true);
                confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
              }}
              className="flex h-52 w-64 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-purple-300 bg-white p-6 shadow-lg"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                <Gift className="h-8 w-8" />
              </div>
              <p className="font-serif text-lg font-bold text-neutral-800">
                You got a secret note!
              </p>
              <span className="mt-3 rounded-full bg-purple-600 px-4 py-1.5 text-xs font-bold text-white">
                Tap to Unwrap 🎁
              </span>
            </motion.button>
          </motion.div>
        ) : (
          /* STAGE 3: FINAL BIRTHDAY WISH & PHOTO */
          <motion.div
            key="wish"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="my-auto flex w-full flex-col items-center space-y-5"
          >
            {imageUrl && (
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lg -rotate-2">
                <img
                  src={imageUrl}
                  alt="Birthday Memory"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="w-full rounded-3xl border border-amber-100 bg-white/95 p-6 shadow-md">
              <div className="mb-2 inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                <Sparkles className="h-4 w-4" /> Wish You The Best Year Ahead
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-700">
                {message}
              </p>
              <p className="mt-4 text-right font-serif text-sm font-bold text-purple-600">
                — Lots of love, {senderName}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Viral Watermark */}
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