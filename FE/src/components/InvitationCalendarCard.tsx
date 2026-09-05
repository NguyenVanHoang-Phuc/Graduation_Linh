"use client";

import { useSearchParams } from "next/navigation";
import { CeremonyInfo } from "@/types";

interface InvitationCalendarCardProps {
  ceremony: CeremonyInfo;
}

export default function InvitationCalendarCard({
  ceremony,
}: InvitationCalendarCardProps) {
  const searchParams = useSearchParams();
  const guestQuery = searchParams.get("to") || searchParams.get("guest");

  // Days in September 2026 (Sept 1, 2026 is Tuesday)
  // Day of week headers: T2, T3, T4, T5, T6, T7, CN
  const calendarDays = [
    // Empty for Monday before Sept 1
    "",
    "1", "2", "3", "4", "5", "6",
    "7", "8", "9", "10", "11", "12", "13",
    "14", "15", "16", "17", "18", "19", "20",
    "21", "22", "23", "24", "25", "26", "27",
    "28", "29", "30"
  ];

  return (
    <section id="invitation" className="py-14 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white text-[#1E4D3A] rounded-[38px] p-7 sm:p-11 shadow-[0_22px_60px_rgba(30,77,58,0.12)] border border-[#A7C49A]/35 text-center relative overflow-hidden">
        
        {/* Subtle decorative watermark */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#A7C49A]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#1E4D3A]/5 rounded-full blur-2xl pointer-events-none" />

        {/* Top Header: THÂN GỬI */}
        <h3 className="text-xs sm:text-sm font-extrabold tracking-[0.28em] text-[#1E4D3A] uppercase mb-1">
          THÂN GỬI
        </h3>

        {/* Calligraphy / Elegant Recipient Text */}
        <div className="my-2">
          <h2 className="font-script text-3xl sm:text-5xl text-[#1E4D3A] leading-tight drop-shadow-sm font-normal py-1">
            {guestQuery || "Những người Linh yêu mến"}
          </h2>
        </div>

        {/* Time slot */}
        <p className="text-sm sm:text-base font-bold text-[#1E4D3A]/85 tracking-widest uppercase my-4">
          09:00 — 12:00
        </p>

        {/* Big Date Header Box */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 border-y border-[#A7C49A]/40 py-3.5 my-6">
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#1E4D3A] uppercase">
            Tháng 09
          </span>
          <span className="text-5xl sm:text-6xl font-black text-[#1E4D3A] tracking-tight font-serif">
            12
          </span>
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#1E4D3A] uppercase">
            Năm 2026
          </span>
        </div>

        {/* September Calendar Grid */}
        <div className="max-w-md mx-auto">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1.5 mb-2.5">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => (
              <div
                key={day}
                className="py-1.5 rounded-lg bg-[#EAEFE6] text-[#1E4D3A] text-xs font-extrabold tracking-wide text-center"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-sm font-semibold">
            {calendarDays.map((d, index) => {
              const isCeremonyDay = d === "12";
              return (
                <div
                  key={index}
                  className={`h-9 sm:h-10 flex items-center justify-center rounded-xl transition-all ${
                    isCeremonyDay
                      ? "bg-[#1E4D3A] text-white font-black text-base shadow-md shadow-[#1E4D3A]/30 scale-105 ring-2 ring-[#A7C49A]"
                      : d
                      ? "text-[#1E4D3A]/80 hover:bg-[#EAEFE6]"
                      : ""
                  }`}
                >
                  {d}
                </div>
              );
            })}
          </div>
        </div>

        {/* Venue subtext */}
        <div className="mt-8 pt-5 border-t border-[#A7C49A]/30 text-xs sm:text-sm text-[#1E4D3A]/75 font-medium">
          <p className="font-bold text-[#1E4D3A] text-sm sm:text-base">
            {ceremony.venueName || "Trường Đại học FPT Đà Nẵng"}
          </p>
          <p className="text-[#1E4D3A]/60 text-xs mt-1">
            {ceremony.address || "Khu đô thị FPT City, Ngũ Hành Sơn, Đà Nẵng"}
          </p>
        </div>
      </div>
    </section>
  );
}
