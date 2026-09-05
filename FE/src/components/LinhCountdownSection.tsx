"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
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
        
        {/* Main Countdown Card matching Image 1 */}
        <div className="bg-[#FBFBFA] rounded-[36px] p-6 sm:p-9 shadow-[0_20px_50px_rgba(30,77,58,0.08)] border border-[#A7C49A]/35 text-center mb-6">
          
          {/* Header with Clock Icon */}
          <div className="flex items-center justify-center gap-2 text-[#1E4D3A] font-extrabold text-xs sm:text-sm uppercase tracking-widest mb-6">
            <Clock className="w-4 h-4 text-[#1E4D3A]" />
            <span>ĐẾM NGƯỢC ĐẾN NGÀY LỄ TỐT NGHIỆP</span>
          </div>

          {/* 4 Sage Green Clock Boxes */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 mb-8">
            {[
              { label: "Ngày", value: timeLeft.days },
              { label: "Giờ", value: timeLeft.hours },
              { label: "Phút", value: timeLeft.minutes },
              { label: "Giây", value: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#A7C49A] rounded-2xl py-3.5 sm:py-5 px-2 flex flex-col items-center justify-center shadow-sm"
              >
                <span className="text-2xl sm:text-4xl font-extrabold text-[#1E4D3A] leading-none">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1E4D3A]/85 mt-2">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* 2 Action Buttons matching reference photo */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="#rsvp"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1E4D3A] text-white font-bold text-xs sm:text-sm shadow-md hover:bg-[#143729] active:scale-95 transition-all text-center"
            >
              Xác Nhận Tham Dự
            </a>

            <a
              href="#venue"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-[#1E4D3A] font-bold text-xs sm:text-sm border border-[#1E4D3A] hover:bg-[#EAEFE6]/50 active:scale-95 transition-all text-center"
            >
              Địa Điểm & Bản Đồ
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
