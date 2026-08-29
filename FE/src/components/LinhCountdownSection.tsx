"use client";

import { useEffect, useState } from "react";
import { Clock, Sparkles, MapPin } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhCountdownSectionProps {
  ceremony: CeremonyInfo;
}

export default function LinhCountdownSection({ ceremony }: LinhCountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const parseCeremonyDate = (dateStr?: string) => {
    if (!dateStr) return new Date("2026-09-12T09:00:00+07:00");
    if (dateStr.includes("+") || dateStr.endsWith("Z")) {
      return new Date(dateStr);
    }
    return new Date(`${dateStr.replace(" ", "T")}+07:00`);
  };

  useEffect(() => {
    const calculateTime = () => {
      const target = parseCeremonyDate(ceremony.ceremonyDateTime).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [ceremony.ceremonyDateTime]);

  return (
    <section className="py-8 px-4 flex flex-col items-center">
      <div className="w-full max-w-xl">
        
        {/* Main Countdown Card */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 text-center mb-6">
          
          {/* Header */}
          <div className="flex items-center justify-center gap-2 text-[#1e3a5f] font-extrabold text-xs sm:text-sm uppercase tracking-widest mb-6">
            <Clock className="w-4 h-4 text-[#1e3a5f]" />
            <span>Đếm Ngược Đến Ngày Lễ Tốt Nghiệp</span>
          </div>

          {/* 4 Clock Boxes */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
            {[
              { label: "Ngày", value: timeLeft.days },
              { label: "Giờ", value: timeLeft.hours },
              { label: "Phút", value: timeLeft.minutes },
              { label: "Giây", value: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#f0f6fc] rounded-2xl p-3 sm:p-4 border border-[#d6e6f7] flex flex-col items-center justify-center"
              >
                <span className="text-2xl sm:text-4xl font-extrabold text-[#1e3a5f] leading-none">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#1e3a5f]/80 mt-2">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2 Big Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <a
            href="#rsvp"
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#1e3a5f] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#1e3a5f]/30 hover:bg-[#162c47] active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4 text-sky-300" />
            <span>Xác Nhận Tham Dự</span>
          </a>

          <a
            href="#venue"
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-white text-[#1e3a5f] font-bold text-sm sm:text-base shadow-lg shadow-black/5 border border-slate-200 hover:bg-slate-50 active:scale-95 transition-all"
          >
            <MapPin className="w-4 h-4 text-[#1e3a5f]" />
            <span>Địa Điểm & Bản Đồ</span>
          </a>
        </div>

      </div>
    </section>
  );
}
