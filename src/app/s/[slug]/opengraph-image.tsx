import { ImageResponse } from "next/og";
import { supabase } from "@/lib/supabase";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: surprise } = await supabase
    .from("surprises")
    .select("sender_name, receiver_name")
    .eq("slug", slug)
    .single();

  const receiver = surprise?.receiver_name || "You";
  const sender = surprise?.sender_name || "Someone Special";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #ffe4e6 0%, #fff1f2 50%, #fce7f3 100%)",
          fontFamily: "sans-serif",
          padding: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "white",
            borderRadius: "40px",
            padding: "60px 80px",
            boxShadow: "0 20px 50px rgba(225, 29, 72, 0.15)",
            border: "4px solid #fecdd3",
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 16 }}>💌</div>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: "#171717",
              marginBottom: 12,
            }}
          >
            Hey {receiver}!
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#e11d48",
              fontWeight: 600,
            }}
          >
            {sender} sent you an interactive surprise
          </div>
          <div
            style={{
              marginTop: 32,
              background: "#e11d48",
              color: "white",
              padding: "14px 36px",
              borderRadius: "999px",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Tap to Open ✨
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}