"use client";

import React, { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import imageCompression from "browser-image-compression";
import { supabase } from "@/lib/supabase";
import { MUSIC_TRACKS, getMusicUrl } from "@/lib/music";
import ApologyLoveCard from "@/components/templates/ApologyLoveCard";
import BirthdaySurprise from "@/components/templates/BirthdaySurprise";
import AnniversaryCounter from "@/components/templates/AnniversaryCounter";
import FriendshipQuiz from "@/components/templates/FriendshipQuiz";
import { Eye, Edit3, Upload, Check, Copy, Share2, Loader2, Sparkles, ArrowLeft, Music } from "lucide-react";
import Link from "next/link";

function BuilderContent() {
  const params = useParams();
  const templateId = (params?.templateId as string) || "apology-love";

  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [senderName, setSenderName] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [message, setMessage] = useState("");
  const [questionText, setQuestionText] = useState(
    "Will you forgive me & go on a coffee date with me? 🥺"
  );
  const [specialDate, setSpecialDate] = useState("2024-02-14");
  const [musicTrack, setMusicTrack] = useState<string>(
    templateId === "birthday-wish"
      ? "birthday"
      : templateId === "friendship-quiz"
      ? "lofi"
      : "romantic"
  );
  const [imageUrl, setImageUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 0.25,
        maxWidthOrHeight: 1080,
        useWebWorker: true,
      });

      const fileExt = file.name.split(".").pop() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("surprise-photos")
        .upload(fileName, compressedFile);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("surprise-photos")
        .getPublicUrl(fileName);

      setImageUrl(data.publicUrl);
    } catch (err) {
      alert("Photo upload failed. Please try another image.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateLink = async () => {
    if (!senderName.trim() || !receiverName.trim() || !message.trim()) {
      alert("Please fill in your name, their name, and a message!");
      return;
    }

    try {
      setSaving(true);
      const cleanName = receiverName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 10);
      const randomCode = Math.random().toString(36).substring(2, 6);
      const slug = `${cleanName || "for-you"}-${randomCode}`;

      const { error } = await supabase.from("surprises").insert({
        slug,
        template_id: templateId,
        sender_name: senderName.trim(),
        receiver_name: receiverName.trim(),
        message: message.trim(),
        question_text: templateId === "apology-love" ? questionText.trim() : null,
        special_date: templateId === "anniversary-counter" ? specialDate : null,
        music_track: musicTrack,
        image_url: imageUrl || null,
        is_paid: true,
      });

      if (error) throw error;
      setCreatedSlug(slug);
    } catch (err) {
      alert("Something went wrong while saving!");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const shareUrl =
    typeof window !== "undefined" && createdSlug
      ? `${window.location.origin}/s/${createdSlug}`
      : "";

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (createdSlug) {
    const whatsappText = encodeURIComponent(
      `Hey ${receiverName}, I made a small surprise for you 💌 Open it here: ${shareUrl}`
    );

    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
        <div className="w-full rounded-3xl bg-white p-6 shadow-xl border border-rose-100">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
            <Check className="h-7 w-7" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-neutral-900">
            Your Link is Ready! 🎉
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Send this secret link to {receiverName} on WhatsApp or Instagram
          </p>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-neutral-100 px-3 py-2.5 text-left">
            <span className="truncate text-xs font-medium text-neutral-700 pr-2">
              {shareUrl}
            </span>
            <button
              onClick={copyLink}
              className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-sm active:scale-95"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <a
            href={`https://wa.me/?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-lg active:scale-95"
          >
            <Share2 className="h-4 w-4" />
            Send on WhatsApp
          </a>

          <a
            href={`/s/${createdSlug}`}
            className="mt-3 block text-xs font-semibold text-rose-600 underline"
          >
            Open Surprise Link →
          </a>
        </div>
      </div>
    );
  }

  const selectedMusicUrl = getMusicUrl(musicTrack);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-rose-100 bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <Link href="/" className="rounded-full p-1 text-neutral-600 hover:bg-neutral-100">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <span className="font-serif text-base font-bold text-rose-600">
            Customize Card
          </span>
        </div>
        <div className="flex rounded-full bg-rose-100/80 p-1">
          <button
            onClick={() => setTab("edit")}
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
              tab === "edit" ? "bg-white text-rose-600 shadow-sm" : "text-neutral-600"
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
          <button
            onClick={() => setTab("preview")}
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
              tab === "preview" ? "bg-white text-rose-600 shadow-sm" : "text-neutral-600"
            }`}
          >
            <Eye className="h-3.5 w-3.5" /> Preview
          </button>
        </div>
      </div>

      {tab === "preview" ? (
        <div className="flex-1">
          {templateId === "birthday-wish" ? (
            <BirthdaySurprise
              senderName={senderName || "Your Name"}
              receiverName={receiverName || "Friend"}
              message={
                message ||
                "Write your birthday wish in the Edit tab to preview it here..."
              }
              imageUrl={imageUrl || undefined}
              musicUrl={selectedMusicUrl}
            />
          ) : templateId === "anniversary-counter" ? (
            <AnniversaryCounter
              senderName={senderName || "You"}
              receiverName={receiverName || "Partner"}
              message={
                message ||
                "Every single day with you feels like my favorite memory..."
              }
              specialDate={specialDate}
              imageUrl={imageUrl || undefined}
              musicUrl={selectedMusicUrl}
            />
          ) : templateId === "friendship-quiz" ? (
            <FriendshipQuiz
              senderName={senderName || "Your Name"}
              receiverName={receiverName || "Bestie"}
              message={
                message ||
                "Write your secret note in the Edit tab to see it unlock after the quiz!"
              }
              imageUrl={imageUrl || undefined}
              musicUrl={selectedMusicUrl}
            />
          ) : (
            <ApologyLoveCard
              senderName={senderName || "Your Name"}
              receiverName={receiverName || "Cutie"}
              message={
                message ||
                "Write your heartfelt message in the Edit tab to see it appear right here..."
              }
              questionText={questionText}
              imageUrl={imageUrl || undefined}
              musicUrl={selectedMusicUrl}
            />
          )}
        </div>
      ) : (
        <div className="flex-1 space-y-4 px-4 py-5 pb-24">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Your Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Arijit"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Their Name (Receiver) *
            </label>
            <input
              type="text"
              placeholder="e.g. Riya"
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
            />
          </div>

          {templateId === "anniversary-counter" && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-700">
                When did your journey start? *
              </label>
              <input
                type="date"
                value={specialDate}
                onChange={(e) => setSpecialDate(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Your Secret Note / Message *
            </label>
            <textarea
              rows={4}
              placeholder="Write something sweet, funny, or a heartfelt wish..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white p-3.5 text-sm outline-none focus:border-rose-400"
            />
          </div>

          {templateId === "apology-love" && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-700">
                Interactive Question (Runaway &apos;No&apos; Button)
              </label>
              <input
                type="text"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
              />
            </div>
          )}

          {/* Background Music Selector */}
          <div>
            <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-neutral-700">
              <Music className="h-3.5 w-3.5 text-rose-500" /> Background Music
            </label>
            <div className="flex flex-wrap gap-2">
              {MUSIC_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setMusicTrack(track.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                    musicTrack === track.id
                      ? "bg-rose-600 text-white shadow-sm"
                      : "border border-neutral-200 bg-white text-neutral-700 hover:border-rose-300"
                  }`}
                >
                  {track.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Add a Cute Photo (Optional)
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-rose-200 bg-rose-50/50 py-4 text-xs font-semibold text-rose-600 active:scale-98">
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Compressing &amp; Uploading...
                </>
              ) : imageUrl ? (
                <>
                  <Check className="h-4 w-4 text-green-600" /> Photo Uploaded! Tap to change
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" /> Tap to Upload Photo
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>
      )}

      {tab === "edit" && (
        <div className="sticky bottom-0 z-20 border-t border-rose-100 bg-white/95 p-4 backdrop-blur">
          <button
            onClick={handleCreateLink}
            disabled={saving || uploading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-200 active:scale-95 disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating Link...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Generate Free Link ✨
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default function CreateSurprisePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center text-sm text-rose-600">
          Loading builder...
        </div>
      }
    >
      <BuilderContent />
    </Suspense>
  );
}