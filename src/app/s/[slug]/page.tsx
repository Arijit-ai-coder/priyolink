import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import { getMusicUrl } from "@/lib/music";
import ApologyLoveCard from "@/components/templates/ApologyLoveCard";
import BirthdaySurprise from "@/components/templates/BirthdaySurprise";
import AnniversaryCounter from "@/components/templates/AnniversaryCounter";
import FriendshipQuiz from "@/components/templates/FriendshipQuiz";
import Link from "next/link";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const { data: surprise } = await supabase
    .from("surprises")
    .select("sender_name, receiver_name, template_id")
    .eq("slug", slug)
    .single();

  if (!surprise) {
    return { title: "Secret Surprise 💌 | PriyoLink" };
  }

  const titleMap: Record<string, string> = {
    "birthday-wish": `Happy Birthday ${surprise.receiver_name}! 🎂`,
    "anniversary-counter": `${surprise.sender_name} & ${surprise.receiver_name} ❤️`,
    "friendship-quiz": `A Fun Quiz for ${surprise.receiver_name} 🎯`,
    "apology-love": `For ${surprise.receiver_name} 💌 — A Secret Note`,
  };

  return {
    title: titleMap[surprise.template_id] || `For ${surprise.receiver_name} 💌`,
    description: `${surprise.sender_name} created a special interactive surprise just for you. Tap to open!`,
  };
}

export default async function SurprisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: surprise, error } = await supabase
    .from("surprises")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !surprise || !surprise.is_paid) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-2xl font-bold text-neutral-800">
          Surprise Not Found 💔
        </h1>
        <p className="mt-2 text-xs text-neutral-500">
          This link may have expired or hasn&apos;t been unlocked yet.
        </p>
        <Link
          href="/"
          className="mt-5 rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold text-white shadow"
        >
          Create Your Own Surprise
        </Link>
      </div>
    );
  }

  const musicUrl = getMusicUrl(surprise.music_track);

  if (surprise.template_id === "birthday-wish") {
    return (
      <BirthdaySurprise
        senderName={surprise.sender_name}
        receiverName={surprise.receiver_name}
        message={surprise.message}
        imageUrl={surprise.image_url || undefined}
        musicUrl={musicUrl}
      />
    );
  }

  if (surprise.template_id === "anniversary-counter") {
    return (
      <AnniversaryCounter
        senderName={surprise.sender_name}
        receiverName={surprise.receiver_name}
        message={surprise.message}
        specialDate={surprise.special_date || undefined}
        imageUrl={surprise.image_url || undefined}
        musicUrl={musicUrl}
      />
    );
  }

  if (surprise.template_id === "friendship-quiz") {
    return (
      <FriendshipQuiz
        senderName={surprise.sender_name}
        receiverName={surprise.receiver_name}
        message={surprise.message}
        imageUrl={surprise.image_url || undefined}
        musicUrl={musicUrl}
      />
    );
  }

  return (
    <ApologyLoveCard
      senderName={surprise.sender_name}
      receiverName={surprise.receiver_name}
      message={surprise.message}
      questionText={surprise.question_text || undefined}
      imageUrl={surprise.image_url || undefined}
      musicUrl={musicUrl}
    />
  );
}