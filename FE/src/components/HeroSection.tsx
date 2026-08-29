"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CeremonyInfo, SummaryStats } from "@/types";
import {
  Clock,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";

interface HeroSectionProps {
  ceremony: CeremonyInfo;
  stats: SummaryStats;
}

export default function HeroSection({ ceremony }: HeroSectionProps) {
  const searchParams = useSearchParams();
  const rawRecipient = searchParams.get("to") || searchParams.get("name") || "Chị Phương Sún";
  const recipientName = decodeURIComponent(rawRecipient).trim();

  // 3 Ảnh nhỏ cuộn phim + 1 Ảnh lớn chính
  const filmPhotos = [
    { id: 1, src: "/linh1.jpg", fallbackSrc: "/linhgrd.jpg", alt: "Khoảnh khắc 1", crop: "object-cover object-center" },
    { id: 2, src: "/linh2.jpg", fallbackSrc: "/linhgrd.jpg", alt: "Khoảnh khắc 2", crop: "object-center" },
    { id: 3, src: "/linh3.jpg", fallbackSrc: "/linhgrd.jpg", alt: "Khoảnh khắc 3", crop: "object-cover object-center" },
  ];

  const [selectedMainPhoto, setSelectedMainPhoto] = useState<string>("/linhgrd.jpg");

  // Target Date: September 12, 2026 09:00 AM
  const ceremonyDate = ceremony?.ceremonyDateTime
    ? new Date(ceremony.ceremonyDateTime)
    : new Date("2026-09-12T09:00:00+07:00");
  const targetTime = ceremonyDate.getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetTime - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const downloadIcsCalendar = () => {
    const title = `Lễ Tốt Nghiệp 2026 - ${ceremony.graduateName || "Đỗ Ngọc Linh"} (${ceremony.universityName || "Đại học FPT Đà Nẵng"})`;
    const description = `Trân trọng kính mời bạn đến chung vui cùng ${ceremony.graduateName || "Đỗ Ngọc Linh"} tại Lễ Tốt Nghiệp!`;
    const location = `${ceremony.hall || "Khuôn viên"} - ${ceremony.venueName || "Trường Đại học FPT Đà Nẵng"}`;
    const startDate = "20260912T020000Z";
    const endDate = "20260912T050000Z";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Graduation Invitation//VI",
      "BEGIN:VEVENT",
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "le-tot-nghiep-do-ngoc-linh.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative pt-6 sm:pt-10 pb-8 px-4 sm:px-6 overflow-hidden">
      {/* Background Top Corner Geometric Ribbon Accent */}
      <div className="absolute top-0 left-0 w-48 sm:w-72 h-12 sm:h-20 bg-[#6e1524] transform -skew-y-3 -translate-y-6 shadow-xl z-0" />

      <div className="max-w-2xl lg:max-w-3xl mx-auto relative z-10 space-y-8">
        
        {/* ========================================================= */}
        {/* CARD 1: TRÂN TRỌNG KÍNH MỜI */}
        {/* ========================================================= */}
        <div className="steel-card p-6 sm:p-10 md:p-12 text-center transition-all duration-300">
          
          {/* Header Title */}
          <h2 className="text-[#1c3c5a] font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-wider">
            TRÂN TRỌNG KÍNH MỜI
          </h2>

          {/* Cursive Guest Name */}
          <p className="font-script text-4xl sm:text-6xl md:text-7xl text-[#1c3c5a] my-4 sm:my-6 leading-snug">
            {recipientName}
          </p>

          {/* Time Slot */}
          <p className="text-[#1c3c5a] font-extrabold text-lg sm:text-2xl tracking-wide mb-6">
            09:00 - 12:00
          </p>

          {/* Date Row: THÁNG 09 | 12 | NĂM 2026 */}
          <div className="grid grid-cols-3 items-center gap-4 my-6 sm:my-8 max-w-lg mx-auto">
            <div className="border-t-2 border-b-2 border-[#1c3c5a]/30 py-2 text-center">
              <span className="text-[#1c3c5a] font-black text-base sm:text-xl tracking-wider uppercase">
                THÁNG 09
              </span>
            </div>

            <div className="text-center">
              <span className="text-[#1c3c5a] font-black text-6xl sm:text-7xl md:text-8xl leading-none">
                12
              </span>
            </div>

            <div className="border-t-2 border-b-2 border-[#1c3c5a]/30 py-2 text-center">
              <span className="text-[#1c3c5a] font-black text-base sm:text-xl tracking-wider uppercase">
                NĂM 2026
              </span>
            </div>
          </div>

          {/* Calendar Widget for September 2026 */}
          <div className="mt-8 pt-4 max-w-lg mx-auto">
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-3">
              {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => (
                <div
                  key={day}
                  className="bg-[#c3e8fa] text-[#1c3c5a] font-extrabold text-xs sm:text-sm py-2 rounded-md flex items-center justify-center shadow-xs"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-sm sm:text-base font-semibold text-[#30485f]">
              <div />
              <div className="py-1.5 sm:py-2">1</div>
              <div className="py-1.5 sm:py-2">2</div>
              <div className="py-1.5 sm:py-2">3</div>
              <div className="py-1.5 sm:py-2">4</div>
              <div className="py-1.5 sm:py-2">5</div>
              <div className="py-1.5 sm:py-2">6</div>

              <div className="py-1.5 sm:py-2">7</div>
              <div className="py-1.5 sm:py-2">8</div>
              <div className="py-1.5 sm:py-2">9</div>
              <div className="py-1.5 sm:py-2">10</div>
              <div className="py-1.5 sm:py-2">11</div>
              <div className="py-1.5 sm:py-2 font-black text-white bg-[#1c3c5a] rounded-lg text-base sm:text-lg scale-110 shadow-md">
                12
              </div>
              <div className="py-1.5 sm:py-2">13</div>

              <div className="py-1.5 sm:py-2">14</div>
              <div className="py-1.5 sm:py-2">15</div>
              <div className="py-1.5 sm:py-2">16</div>
              <div className="py-1.5 sm:py-2">17</div>
              <div className="py-1.5 sm:py-2">18</div>
              <div className="py-1.5 sm:py-2">19</div>
              <div className="py-1.5 sm:py-2">20</div>

              <div className="py-1.5 sm:py-2">21</div>
              <div className="py-1.5 sm:py-2">22</div>
              <div className="py-1.5 sm:py-2">23</div>
              <div className="py-1.5 sm:py-2">24</div>
              <div className="py-1.5 sm:py-2">25</div>
              <div className="py-1.5 sm:py-2">26</div>
              <div className="py-1.5 sm:py-2">27</div>

              <div className="py-1.5 sm:py-2">28</div>
              <div className="py-1.5 sm:py-2">29</div>
              <div className="py-1.5 sm:py-2">30</div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* DUAL PHOTO SECTION: 3 ẢNH NHỎ CUỘN PHIM + 1 ẢNH LỚN CHÍNH */}
        {/* ========================================================= */}
        <div className="relative rounded-[32px] overflow-hidden shadow-2xl bg-black/40 border border-white/20">
          <div className="flex flex-row items-stretch h-[380px] sm:h-[480px] md:h-[560px] relative">
            
            {/* LEFT: Cuộn Phim 3 Khung Ảnh Nhỏ (Filmstrip) */}
            <div className="w-28 sm:w-36 md:w-44 bg-[#111111] shrink-0 border-r border-white/30 flex flex-col justify-between p-2 sm:p-3 relative overflow-hidden">
              {/* Lỗ răng cưa Trái & Phải */}
              <div className="absolute left-1 top-0 bottom-0 w-2 flex flex-col justify-around pointer-events-none">
                {[...Array(14)].map((_, i) => (
                  <div key={i} className="w-2 h-3.5 sm:h-4 bg-white/70 rounded-xs" />
                ))}
              </div>
              <div className="absolute right-1 top-0 bottom-0 w-2 flex flex-col justify-around pointer-events-none">
                {[...Array(14)].map((_, i) => (
                  <div key={i} className="w-2 h-3.5 sm:h-4 bg-white/70 rounded-xs" />
                ))}
              </div>

              {/* 3 Khung Ảnh Nhỏ */}
              <div className="space-y-3 sm:space-y-4 px-2 sm:px-3 z-10 my-auto">
                {filmPhotos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedMainPhoto(photo.src || photo.fallbackSrc)}
                    className="w-full aspect-[4/3] relative rounded-lg overflow-hidden border-2 border-white/50 bg-slate-900 shadow-lg hover:border-white hover:scale-105 active:scale-95 transition-all block cursor-pointer"
                    title="Bấm để xem ảnh này ở khung lớn"
                  >
                    <Image
                      src={photo.src}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = photo.fallbackSrc;
                      }}
                      alt={photo.alt}
                      fill
                      className={`object-cover ${photo.crop} filter brightness-95 hover:brightness-110 transition`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: 1 Ảnh Lớn Chính */}
            <div className="flex-1 relative overflow-hidden bg-slate-900">
              <Image
                key={selectedMainPhoto}
                src={selectedMainPhoto}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/linhgrd.jpg";
                }}
                alt="Đỗ Ngọc Linh - Lễ Tốt Nghiệp"
                fill
                priority
                className="object-cover object-center transition-all duration-500 animate-in fade-in"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

              {/* Floating Rainbow Soap Bubbles */}
              <div className="bubble w-8 h-8 sm:w-10 sm:h-10 left-[15%]" style={{ animationDelay: "0s", animationDuration: "5s" }} />
              <div className="bubble w-12 h-12 sm:w-16 sm:h-16 left-[45%]" style={{ animationDelay: "1.5s", animationDuration: "7s" }} />
              <div className="bubble w-6 h-6 sm:w-8 sm:h-8 left-[75%]" style={{ animationDelay: "3s", animationDuration: "4.5s" }} />
              <div className="bubble w-10 h-10 sm:w-14 sm:h-14 left-[30%]" style={{ animationDelay: "2s", animationDuration: "6.5s" }} />
              <div className="bubble w-7 h-7 sm:w-9 sm:h-9 left-[60%]" style={{ animationDelay: "4s", animationDuration: "5.5s" }} />
              <div className="bubble w-9 h-9 sm:w-11 sm:h-11 left-[85%]" style={{ animationDelay: "0.8s", animationDuration: "6s" }} />

              {/* Tag Tên & Nút Tải Lịch */}
              <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between z-10">
                <span className="px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-bold shadow-md">
                  {ceremony.graduateName || "Đỗ Ngọc Linh"} 🎓 FPTU 2026
                </span>
                <button
                  onClick={downloadIcsCalendar}
                  className="p-2.5 sm:p-3 rounded-full bg-white text-[#1c3c5a] hover:bg-slate-100 active:scale-95 transition shadow-xl"
                  title="Lưu vào Lịch"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* COUNTDOWN TIMER BADGE */}
        {/* ========================================================= */}
        <div className="steel-card-subtle p-6 sm:p-8 text-center">
          <div className="flex items-center justify-center gap-2 text-[#1c3c5a] text-sm sm:text-base font-extrabold uppercase tracking-wider mb-4">
            <Clock className="w-5 h-5 text-[#204b73]" />
            <span>Đếm ngược đến Ngày Lễ Tốt Nghiệp</span>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
            <div className="bg-[#eef6fb] rounded-2xl p-3 sm:p-4 border border-[#c3e8fa] shadow-sm">
              <span className="font-black text-2xl sm:text-3xl md:text-4xl text-[#1c3c5a] block leading-none">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="text-xs sm:text-sm text-[#526e88] font-bold mt-1 block">Ngày</span>
            </div>
            <div className="bg-[#eef6fb] rounded-2xl p-3 sm:p-4 border border-[#c3e8fa] shadow-sm">
              <span className="font-black text-2xl sm:text-3xl md:text-4xl text-[#1c3c5a] block leading-none">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-xs sm:text-sm text-[#526e88] font-bold mt-1 block">Giờ</span>
            </div>
            <div className="bg-[#eef6fb] rounded-2xl p-3 sm:p-4 border border-[#c3e8fa] shadow-sm">
              <span className="font-black text-2xl sm:text-3xl md:text-4xl text-[#1c3c5a] block leading-none">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-xs sm:text-sm text-[#526e88] font-bold mt-1 block">Phút</span>
            </div>
            <div className="bg-[#eef6fb] rounded-2xl p-3 sm:p-4 border border-[#c3e8fa] shadow-sm">
              <span className="font-black text-2xl sm:text-3xl md:text-4xl text-[#1c3c5a] block leading-none">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-xs sm:text-sm text-[#526e88] font-bold mt-1 block">Giây</span>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <a
            href="#rsvp"
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#204b73] hover:bg-[#183a5a] text-white font-extrabold text-sm sm:text-base shadow-xl transition-all active:scale-95"
          >
            <Sparkles className="w-5 h-5" />
            <span>Xác Nhận Tham Dự</span>
          </a>
          <a
            href="#venue"
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-white hover:bg-slate-100 text-[#1c3c5a] font-extrabold text-sm sm:text-base shadow-xl transition-all active:scale-95"
          >
            <MapPin className="w-5 h-5 text-[#204b73]" />
            <span>Địa Điểm & Bản Đồ</span>
          </a>
        </div>

      </div>
    </section>
  );
}
