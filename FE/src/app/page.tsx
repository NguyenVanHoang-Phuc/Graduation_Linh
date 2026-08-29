"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import LinhHeroSection from "@/components/LinhHeroSection";
import LinhCountdownSection from "@/components/LinhCountdownSection";
import InvitationCalendarCard from "@/components/InvitationCalendarCard";
import LinhChapterQuote from "@/components/LinhChapterQuote";
import LinhVenueLocation from "@/components/LinhVenueLocation";
import LinhRsvpSection from "@/components/LinhRsvpSection";
import LinhWishesGuestbook from "@/components/LinhWishesGuestbook";
import MusicPlayer from "@/components/MusicPlayer";
import { CeremonyInfo, SummaryStats } from "@/types";
import { fetchCeremonyInfo, fetchSummaryStats } from "@/lib/api";
import { GraduationCap, Heart } from "lucide-react";

export default function Home() {
  const [ceremony, setCeremony] = useState<CeremonyInfo | null>(null);
  const [stats, setStats] = useState<SummaryStats>({
    totalRsvps: 0,
    totalConfirmedGuests: 0,
    totalWishes: 0,
    totalLikes: 0,
  });

  const loadData = async () => {
    try {
      const [ceremonyData, statsData] = await Promise.all([
        fetchCeremonyInfo(),
        fetchSummaryStats(),
      ]);
      setCeremony(ceremonyData);
      setStats(statsData);
    } catch {}
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!ceremony) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#24426b]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-sky-300/30 border-t-sky-400 animate-spin" />
          <p className="text-sm text-sky-100 font-serif tracking-wider">
            Đang tải thư mời tốt nghiệp...
          </p>
        </div>
      </div>
    );
  }

  // Ensure default name is Đỗ Ngọc Linh for Linh's invitation
  const linhCeremony: CeremonyInfo = {
    ...ceremony,
    graduateName:
      ceremony.graduateName === "Nguyễn Văn Hoàng Phúc"
        ? "Đỗ Ngọc Linh"
        : ceremony.graduateName,
  };

  return (
    <main className="min-h-screen bg-[#24426b] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200 relative font-sans">
      {/* Top Navbar */}
      <Navbar ceremony={linhCeremony} />

      {/* 1. Hero Section with Filmstrip Gallery, Floating Bubbles & Side Floating Action Pills */}
      <LinhHeroSection ceremony={linhCeremony} stats={stats} />

      {/* 2. Countdown Timer Box + 2 Action Buttons */}
      <LinhCountdownSection ceremony={linhCeremony} />

      {/* 3. Invitation Calendar Card (Trân Trọng Kính Mời + Month Calendar) */}
      <InvitationCalendarCard ceremony={linhCeremony} />

      {/* 4. A Chapter Worth Remembering (Lời Tự Sự Của Linh) */}
      <LinhChapterQuote ceremony={linhCeremony} />

      {/* 5. Venue Location & Google Maps */}
      <LinhVenueLocation ceremony={linhCeremony} />

      {/* 6. RSVP Submission Form */}
      <LinhRsvpSection ceremony={linhCeremony} onRsvpSuccess={loadData} />

      {/* 7. Congratulatory Guestbook */}
      <LinhWishesGuestbook />

      {/* Floating Background Ambient Music Controller */}
      <MusicPlayer />

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-[#172c48] text-center relative z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-300 mb-4">
            <GraduationCap className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-serif font-bold text-white mb-2">
            {linhCeremony.graduateName}
          </h3>
          <p className="text-xs text-sky-200/70 mb-6 max-w-md mx-auto">
            {linhCeremony.faculty || "Khoa Công nghệ thông tin"} • {linhCeremony.universityName || "Trường Đại học FPT Đà Nẵng"}
          </p>

          <p className="text-xs text-sky-200/50 flex items-center justify-center gap-1">
            <span>Thư mời tốt nghiệp lưu niệm với</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 inline" />
            <span>dành tặng ngày Lễ Tốt Nghiệp 2026.</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
