"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import LinhCoverSection from "@/components/LinhCoverSection";
import InvitationCalendarCard from "@/components/InvitationCalendarCard";
import LinhCountdownSection from "@/components/LinhCountdownSection";
import LinhMomentsGallery from "@/components/LinhMomentsGallery";
import LinhChapterQuote from "@/components/LinhChapterQuote";
import LinhVenueLocation from "@/components/LinhVenueLocation";
import LinhRsvpSection from "@/components/LinhRsvpSection";
import LinhWishesGuestbook from "@/components/LinhWishesGuestbook";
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
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F2]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-[#A7C49A] border-t-[#1E4D3A] animate-spin" />
          <p className="text-sm text-[#1E4D3A] font-serif tracking-wider font-semibold">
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
      !ceremony.graduateName || ceremony.graduateName.includes("Hoàng Phúc")
        ? "Đỗ Ngọc Linh"
        : ceremony.graduateName,
  };

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#1E4D3A] selection:bg-[#A7C49A]/40 selection:text-[#1E4D3A] relative font-sans">
      {/* Fixed Top Navbar */}
      <Navbar ceremony={linhCeremony} />

      {/* Phần 1 - Mở đầu: Cover Letter với linh_main.jpg & Các nút bay */}
      <LinhCoverSection ceremony={linhCeremony} />

      {/* Phần 2 - Thư mời & Lịch: Thân Gửi & Lịch tháng 9/2026 */}
      <InvitationCalendarCard ceremony={linhCeremony} />

      {/* Phần 3 - Đếm ngược: 4 ô xanh sage & 2 nút bấm */}
      <LinhCountdownSection ceremony={linhCeremony} />

      {/* Phần 4 - Moments to Remember: Filmstrip Gallery với linh_1, 2, 3 */}
      <LinhMomentsGallery ceremony={linhCeremony} />

      {/* Phần 5 - Tâm thư: Cormorant Garamond italic */}
      <LinhChapterQuote ceremony={linhCeremony} />

      {/* Phần 6 - Địa điểm & Google Maps */}
      <LinhVenueLocation ceremony={linhCeremony} />

      {/* Phần 7 - Xác nhận tham dự (RSVP): Chỉ 2 mục Họ tên & Trạng thái */}
      <LinhRsvpSection ceremony={linhCeremony} onRsvpSuccess={loadData} />

      {/* Phần 8 - Sổ lưu bút chúc mừng: Không bắt buộc, bỏ quan hệ */}
      <LinhWishesGuestbook />

      {/* Footer */}
      <footer className="py-12 border-t border-[#A7C49A]/30 bg-[#F2F2EC] text-center relative z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EAEFE6] border border-[#A7C49A]/50 text-[#1E4D3A] mb-4 shadow-sm">
            <GraduationCap className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-serif font-bold text-[#1E4D3A] mb-2">
            {linhCeremony.graduateName}
          </h3>
          <p className="text-xs text-[#1E4D3A]/70 mb-6 max-w-md mx-auto font-medium">
            {linhCeremony.universityName || "Trường Đại học FPT Đà Nẵng"} • Graduation Ceremony 2026
          </p>

          <p className="text-xs text-[#1E4D3A]/60 flex items-center justify-center gap-1">
            <span>Thư mời tốt nghiệp lưu niệm với</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>dành tặng ngày Lễ Tốt Nghiệp 2026.</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
