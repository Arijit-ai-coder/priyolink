export const MUSIC_TRACKS = [
  { id: "romantic", label: "Romantic Piano 🎹", url: "/music/romantic.mp3" },
  { id: "birthday", label: "Happy Celebration 🎉", url: "/music/birthday.mp3" },
  { id: "lofi", label: "Cute Lo-Fi Chill 🌙", url: "/music/lofi.mp3" },
] as const;

export function getMusicUrl(trackId?: string | null): string {
  const found = MUSIC_TRACKS.find((t) => t.id === trackId);
  return found ? found.url : "/music/romantic.mp3";
}