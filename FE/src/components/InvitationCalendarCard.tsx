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
  const guestName = searchParams.get("to") || searchParams.get("guest") || "Quý Khách & Người Thân";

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
    <section className="py-16 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white text-[#1e3a5f] rounded-[36px] p-8 sm:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.18)] border border-slate-100 text-center relative overflow-hidden">
        
        {/* Subtle decorative watermark */}
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-sky-50 rounded-full blur-2xl pointer-events-none" />

        {/* Top Header */}
        <h3 className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#1e3a5f] uppercase mb-3">
          Trân Trọng Kính Mời
        </h3>

        {/* Calligraphy Guest Name */}
        <div className="my-3">
          <h2 className="font-script text-4xl sm:text-6xl text-[#1e3a5f] leading-tight drop-shadow-sm font-normal">
            {guestName}
          </h2>
        </div>

        {/* Time slot */}
        <p className="text-base sm:text-lg font-bold text-[#1e3a5f] tracking-wide mb-8">
          09:00 – 12:00
        </p>

        {/* Big Date Header Box */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 border-y border-slate-200/80 py-4 mb-8">
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#1e3a5f] uppercase">
            Tháng 09
          </span>
          <span className="text-5xl sm:text-6xl font-black text-[#1e3a5f] tracking-tight font-serif">
            12
          </span>
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#1e3a5f] uppercase">
            Năm 2026
          </span>
        </div>

        {/* September Calendar Grid */}
        <div className="max-w-md mx-auto">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1.5 mb-3">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => (
              <div
                key={day}
                className="py-1.5 rounded-lg bg-sky-100/70 text-[#1e3a5f] text-xs font-extrabold tracking-wide text-center"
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
                      ? "bg-[#1e3a5f] text-white font-black text-base shadow-lg shadow-[#1e3a5f]/40 scale-105 ring-2 ring-sky-300"
                      : d
                      ? "text-slate-700 hover:bg-slate-100"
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
        <div className="mt-8 pt-6 border-t border-slate-100 text-xs sm:text-sm text-slate-500 font-medium">
          <p className="font-bold text-[#1e3a5f]">{ceremony.venueName || "Đại học FPT Đà Nẵng"}</p>
          <p className="text-slate-400 text-xs mt-1">{ceremony.hall || "Khuôn viên Đại học FPT Đà Nẵng"}</p>
        </div>
      </div>
    </section>
  );
}
