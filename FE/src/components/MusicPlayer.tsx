"use client";

import { useEffect, useRef, useState } from "react";
import { Disc, Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/music.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.7;

    audio.addEventListener("canplaythrough", () => {
      setHasLoaded(true);
    });

    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("ended", () => setIsPlaying(false));

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Tạm dừng nhạc" : "Phát nhạc Nụ Cười 18 20"}
        className={`group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-2.5 rounded-full backdrop-blur-xl border transition-all duration-300 shadow-xl ${
          isPlaying
            ? "bg-[#1E4D3A] border-[#A7C49A] text-white ring-2 ring-[#A7C49A]/50"
            : "bg-white/95 border-[#A7C49A]/40 text-[#1E4D3A] hover:bg-[#EAEFE6] hover:scale-105"
        }`}
      >
        {/* Vinyl Disc Icon */}
        <div className="relative">
          <div
            className={`w-6 h-6 rounded-full bg-[#EAEFE6] border border-[#A7C49A]/60 flex items-center justify-center text-[#1E4D3A] shadow-inner ${
              isPlaying ? "animate-spin [animation-duration:3s]" : ""
            }`}
          >
            <Disc className="w-3.5 h-3.5" />
          </div>

          {/* Equalizer Wave Animation while playing */}
          {isPlaying && (
            <div className="absolute -bottom-1 -right-1 flex items-end gap-0.5 h-3 bg-[#143729] px-1 py-0.5 rounded-full border border-[#A7C49A]/40">
              <span className="w-0.5 bg-[#A7C49A] h-full animate-bounce rounded-full" />
              <span className="w-0.5 bg-[#A7C49A] h-2/3 animate-bounce [animation-delay:0.2s] rounded-full" />
              <span className="w-0.5 bg-[#A7C49A] h-4/5 animate-bounce [animation-delay:0.4s] rounded-full" />
            </div>
          )}
        </div>

        {/* Track Title & Status */}
        <div className="flex flex-col text-left pr-1">
          <span className="text-[11px] sm:text-xs font-bold leading-tight font-serif">
            Nụ Cười 18 20
          </span>
          <span className="text-[9px] font-medium tracking-wide opacity-80">
            {isPlaying ? "Đang phát • Lofi" : "Bấm để nghe nhạc"}
          </span>
        </div>

        {/* Play / Pause Toggle Icon */}
        <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
          isPlaying
            ? "bg-white/20 text-white"
            : "bg-[#1E4D3A]/10 text-[#1E4D3A] group-hover:bg-[#1E4D3A]/20"
        }`}>
          {isPlaying ? (
            <Pause className="w-3 h-3 fill-current" />
          ) : (
            <Play className="w-3 h-3 fill-current translate-x-0.5" />
          )}
        </div>
      </button>
    </div>
  );
}
