"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ApologyLoveCard from "@/components/templates/ApologyLoveCard";
import BirthdaySurprise from "@/components/templates/BirthdaySurprise";
import AnniversaryCounter from "@/components/templates/AnniversaryCounter";
import FriendshipQuiz from "@/components/templates/FriendshipQuiz";

function DemoContent() {
  const params = useParams();
  const templateId = (params?.templateId as string) || "apology-love";

  return (
    <div className="relative min-h-[100dvh]">
      {/* Floating Top Banner */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-neutral-900/90 px-4 py-2.5 text-white backdrop-blur">
        <span className="text-[11px] font-medium text-neutral-300">
          👀 Live Demo Preview
        </span>
        <Link
          href={`/create/${templateId}`}
          className="rounded-full bg-rose-600 px-3.5 py-1 text-xs font-bold text-white shadow active:scale-95"
        >
          Make Yours Now →
        </Link>
      </div>

      {templateId === "birthday-wish" ? (
        <BirthdaySurprise
          senderName="Arijit"
          receiverName="Riya"
          message="Happy Birthday to the person who makes every ordinary day feel extraordinary! Wishing you endless laughter and success this year."
          imageUrl="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&q=80"
        />
      ) : templateId === "anniversary-counter" ? (
        <AnniversaryCounter
          senderName="Arijit"
          receiverName="Riya"
          specialDate="2024-02-14"
          message="From our first coffee date to every late-night talk, thank you for being my favorite chapter."
          imageUrl="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&q=80"
        />
      ) : templateId === "friendship-quiz" ? (
        <FriendshipQuiz
          senderName="Arijit"
          receiverName="Riya"
          message="No matter how busy life gets, you will always be my favorite person to roast and rely on! ❤️"
          imageUrl="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&q=80"
        />
      ) : (
        <ApologyLoveCard
          senderName="Arijit"
          receiverName="Riya"
          message="I know I messed up yesterday and made you upset. You mean the world to me—let me make it up to you!"
          imageUrl="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&q=80"
        />
      )}
    </div>
  );
}

export default function DemoPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs">Loading demo...</div>}>
      <DemoContent />
    </Suspense>
  );
}