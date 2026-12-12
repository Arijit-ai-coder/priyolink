import Link from "next/link";
import { Heart, Cake, CalendarHeart, HelpCircle, Sparkles, ArrowRight, CheckCircle2, Play } from "lucide-react";

const templates = [
  {
    id: "apology-love",
    title: "Secret Envelope & Runaway 'No'",
    tag: "Most Viral 🔥",
    description:
      "Send a secret love note or apology with a playful 'No' button that runs away when tapped!",
    gradient: "from-rose-500 to-pink-600",
    icon: Heart,
    price: "Free (Beta)",
  },
  {
    id: "birthday-wish",
    title: "Interactive Birthday Cake & Gift",
    tag: "Birthday Special 🎂",
    description:
      "Let them tap to blow out the candle, trigger confetti, and unwrap your secret photo & wish.",
    gradient: "from-amber-500 to-purple-600",
    icon: Cake,
    price: "Free (Beta)",
  },
  {
    id: "anniversary-counter",
    title: "Love & Anniversary Live Counter",
    tag: "Couples Favorite ❤️",
    description:
      "Shows a live second-by-second timer of how long you've been together with your favorite photo & note.",
    gradient: "from-rose-600 to-amber-500",
    icon: CalendarHeart,
    price: "Free (Beta)",
  },
  {
    id: "friendship-quiz",
    title: "How Well Do You Know Me? Quiz",
    tag: "Bestie & Crush 🎯",
    description:
      "Test your best friend or crush with 3 fun questions before unlocking your secret note!",
    gradient: "from-indigo-500 to-cyan-500",
    icon: HelpCircle,
    price: "Free (Beta)",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-[100dvh] flex-col px-5 py-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
            <Heart className="h-4 w-4 fill-white" />
          </div>
          <span className="font-serif text-lg font-bold tracking-tight text-neutral-900">
            PriyoLink
          </span>
        </div>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700">
          No App Needed ✨
        </span>
      </header>

      {/* Hero Section */}
      <section className="mt-7 text-center">
        <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-white px-3 py-1 text-[11px] font-semibold text-rose-600 shadow-sm">
          <Sparkles className="h-3 w-3" /> Ready in 30 seconds
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold leading-tight text-neutral-900">
          Turn Feelings Into an{" "}
          <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Interactive Link
          </span>
        </h1>
        <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
          Don&apos;t send boring text messages. Create a custom mini-website with music, photos &amp; playful surprises to share on WhatsApp.
        </p>
      </section>

      {/* Template Cards */}
      <section className="mt-7 space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
          Choose a Template
        </h2>

        {templates.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-md"
            >
              <div
                className={`flex items-center justify-between bg-gradient-to-r ${item.gradient} px-5 py-4 text-white`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-semibold">
                      {item.tag}
                    </span>
                    <h3 className="mt-0.5 font-serif text-base font-bold">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs leading-relaxed text-neutral-600">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Link
                    href={`/demo/${item.id}`}
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-semibold text-neutral-700 active:scale-95"
                  >
                    <Play className="h-3 w-3 fill-neutral-700" /> Demo
                  </Link>

                  <Link
                    href={`/create/${item.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-bold text-white shadow active:scale-95"
                  >
                    Customize Now <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Trust Badges */}
      <section className="mt-8 rounded-2xl bg-white/80 p-4 border border-rose-100 space-y-2">
        <div className="flex items-center gap-2 text-xs text-neutral-700">
          <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
          <span>Opens directly in WhatsApp &amp; Instagram browser</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-700">
          <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
          <span>Add your own photo, message &amp; background music</span>
        </div>
      </section>
    </div>
  );
}