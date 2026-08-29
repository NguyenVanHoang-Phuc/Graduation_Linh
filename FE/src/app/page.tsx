"use client";

import { Suspense, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VenueLocation from "@/components/VenueLocation";
import RsvpSection from "@/components/RsvpSection";
import WishesGuestbook from "@/components/WishesGuestbook";
import { CeremonyInfo, SummaryStats } from "@/types";
import { fetchCeremonyInfo, fetchSummaryStats } from "@/lib/api";
import { GraduationCap, Heart } from "lucide-react";

export default function Home() {
  const [ceremony, setCeremony] = useState<CeremonyInfo | null>(null);
  const [stats, setStats] = useState<SummaryStats>({
    totalRsvps: 18,
    totalConfirmedGuests: 26,
    totalWishes: 12,
    totalLikes: 48,
  });

  const loadData = async () => {
    try {
      const [ceremonyData, statsData] = await Promise.all([
        fetchCeremonyInfo(),
        fetchSummaryStats(),
      ]);
      setCeremony(ceremonyData);
      setStats(statsData);
    } catch {
      // Fallback is handled inside api.ts
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!ceremony) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#375b7e]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-white animate-spin" />
          <p className="text-base text-white font-medium tracking-wide">
            Đang tải thư mời tốt nghiệp...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#375b7e] text-white selection:bg-[#c3e8fa] selection:text-[#1c3c5a] relative">
      {/* Top Sticky Navbar */}
      <Navbar ceremony={ceremony} />

      {/* Main Content with Suspense for URL SearchParams */}
      <Suspense fallback={null}>
        <HeroSection ceremony={ceremony} stats={stats} />
      </Suspense>

      {/* Venue & Location & Quote */}
      <VenueLocation ceremony={ceremony} />

      {/* RSVP Section */}
      <RsvpSection ceremony={ceremony} onRsvpSuccess={loadData} />

      {/* Congratulatory Wishes Guestbook */}
      <WishesGuestbook />

      {/* Footer */}
      <footer className="py-10 border-t border-white/15 bg-[#264462] text-center text-sm text-white/80 relative z-10 mt-12">
        <div className="max-w-2xl mx-auto px-4 space-y-2.5">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white mb-1 shadow-inner">
            <GraduationCap className="w-6 h-6" />
          </div>
          <p className="font-extrabold text-base text-white">
            {ceremony.graduateName || "Đỗ Ngọc Linh"} &bull; Lễ Tốt Nghiệp 2026
          </p>
          <p className="text-white/80 text-xs sm:text-sm">
            {ceremony.faculty || "Khoa Quản trị Kinh Doanh"} &bull; {ceremony.universityName || "Trường Đại học FPT Đà Nẵng"}
          </p>
          <p className="text-xs text-white/60 pt-2 flex items-center justify-center gap-1.5">
            <span>Thiết kế dành tặng Lễ Tốt Nghiệp với</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 inline" />
            <span>nhiều yêu thương</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
