"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Heart,
  Download,
  Share2,
} from "lucide-react";
import { CeremonyInfo, SummaryStats } from "@/types";

interface LinhHeroSectionProps {
  ceremony: CeremonyInfo;
  stats?: SummaryStats;
}

export default function LinhHeroSection({ ceremony }: LinhHeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const thumbnailPhotos = [
    "/linhgrd.jpg",
    "/linh1.jpg",
    "/linh2.jpg",
    "/linh3.jpg",
  ];

  const [activePhoto, setActivePhoto] = useState(thumbnailPhotos[0]);

  // Parse date with Vietnam UTC+7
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

  const downloadIcsCalendar = () => {
    const ceremonyDate = parseCeremonyDate(ceremony.ceremonyDateTime);
    const startStr = ceremonyDate
      .toISOString()
      .replace(/-|:|\.\d+/g, "")
      .slice(0, 15) + "Z";
    const endDate = new Date(ceremonyDate.getTime() + 4 * 60 * 60 * 1000);
    const endStr = endDate
      .toISOString()
      .replace(/-|:|\.\d+/g, "")
      .slice(0, 15) + "Z";

    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Graduation Invitation//VI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `SUMMARY:Lễ Tốt Nghiệp - ${ceremony.graduateName}`,
      `DESCRIPTION:Thư mời tham dự Lễ Tốt Nghiệp của ${ceremony.graduateName} tại ${ceremony.universityName}.`,
      `LOCATION:${ceremony.hall}, ${ceremony.venueName}, ${ceremony.address}`,
      `DTSTART:${startStr}`,
      `DTEND:${endStr}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Le_Tot_Nghiep_${ceremony.graduateName.replace(/\s+/g, "_")}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const ceremonyDate = parseCeremonyDate(ceremony.ceremonyDateTime);
  const formattedDate = ceremonyDate.toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden bg-[#24426b]">
      
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-radial from-[#325b94]/40 via-transparent to-transparent" />

      {/* Main Center Container */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center relative">
        
        {/* WRAPPER FOR FILMSTRIP + MAIN PHOTO + SIDE FLOATING BUTTONS */}
        <div className="relative w-full flex items-center justify-center">
          
          {/* --- LEFT FLOATING BUTTONS (Desktop) --- */}
          <div className="hidden lg:flex flex-col gap-5 absolute -left-12 xl:-left-20 top-1/2 -translate-y-1/2 z-20">
            {/* Pill 1: Venue */}
            <a
              href="#venue"
              style={{ animationDelay: "0s" }}
              className="animate-paper-1 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#142338]/90 hover:bg-[#1c3250] border border-white/20 hover:border-sky-300 backdrop-blur-xl text-xs font-bold text-slate-100 shadow-2xl shadow-black/60 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 group-hover:bg-sky-400 group-hover:text-[#101b2b] transition-colors">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-sky-200/70 uppercase tracking-wider font-semibold">
                  Địa Điểm
                </span>
                <span className="font-bold text-white">Chỉ Đường Google Maps</span>
              </div>
            </a>

            {/* Pill 2: Save Date */}
            <button
              onClick={downloadIcsCalendar}
              style={{ animationDelay: "1.5s" }}
              className="animate-paper-2 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#142338]/90 hover:bg-[#1c3250] border border-white/20 hover:border-sky-300 backdrop-blur-xl text-xs font-bold text-slate-100 shadow-2xl shadow-black/60 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 group-hover:bg-sky-400 group-hover:text-[#101b2b] transition-colors">
                <Download className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-sky-200/70 uppercase tracking-wider font-semibold">
                  Nhắc Hẹn
                </span>
                <span className="font-bold text-white">Lưu Lịch Vào Điện Thoại</span>
              </div>
            </button>
          </div>

          {/* --- MAIN FILMSTRIP + PHOTO CONTAINER --- */}
          <div className="flex items-center gap-2 sm:gap-3 bg-[#111f33]/90 p-2 sm:p-3 rounded-[36px] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative z-10 max-w-full">
            
            {/* Filmstrip column on the left */}
            <div className="flex flex-col gap-2 py-3 px-1 bg-[#09111c] rounded-2xl border-x-4 border-dashed border-white/30">
              {thumbnailPhotos.map((src, index) => (
                <button
                  key={index}
                  onClick={() => setActivePhoto(src)}
                  className={`w-12 h-16 sm:w-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    activePhoto === src
                      ? "border-sky-400 scale-105 shadow-md shadow-sky-400/30"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main Portrait Frame with Floating Bubbles */}
            <div className="relative w-[280px] sm:w-[380px] md:w-[420px] aspect-[9/13] rounded-[28px] overflow-hidden bg-slate-900 shadow-2xl group">
              <img
                src={activePhoto}
                alt={ceremony.graduateName}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating Bubbles Effect */}
              <div className="absolute top-10 left-12 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 shadow-inner animate-dust pointer-events-none" />
              <div className="absolute top-20 right-14 w-12 h-12 rounded-full bg-white/25 backdrop-blur-sm border border-white/50 shadow-inner animate-dust [animation-delay:1.2s] pointer-events-none" />
              <div className="absolute top-1/3 left-20 w-6 h-6 rounded-full bg-white/30 backdrop-blur-sm border border-white/40 shadow-inner animate-dust [animation-delay:2.4s] pointer-events-none" />
              <div className="absolute top-16 right-28 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 shadow-inner animate-dust [animation-delay:3s] pointer-events-none" />

              {/* Graduate Name Badge (Bottom-Left) */}
              <div className="absolute bottom-4 left-4 z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a121e]/85 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-bold text-white shadow-xl">
                  <span>{ceremony.graduateName}</span>
                  <span className="text-sky-300">🎓</span>
                  <span className="text-sky-200 font-semibold">FPTU 2026</span>
                </div>
              </div>

              {/* Download Icon (Bottom-Right) */}
              <div className="absolute bottom-4 right-4 z-10">
                <a
                  href={activePhoto}
                  download="do_ngoc_linh_tot_nghiep.jpg"
                  target="_blank"
                  className="w-9 h-9 rounded-full bg-white/90 text-[#101b2b] flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 active:scale-95 transition-all"
                  aria-label="Tải ảnh kỷ niệm"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* --- RIGHT FLOATING BUTTONS (Desktop) --- */}
          <div className="hidden lg:flex flex-col gap-5 absolute -right-12 xl:-right-20 top-1/2 -translate-y-1/2 z-20">
            {/* Pill 3: RSVP Highlight Card */}
            <a
              href="#rsvp"
              style={{ animationDelay: "0.8s" }}
              className="animate-paper-2 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#ffe19c] via-[#f5c76c] to-[#e6b350] text-[#142338] font-black text-xs shadow-2xl shadow-[#f5c76c]/35 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-xl bg-[#142338] flex items-center justify-center text-[#f5c76c]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#142338]/80 uppercase tracking-wider font-bold">
                  Tham Dự
                </span>
                <span className="font-black text-[#142338]">Xác Nhận Tham Dự Ngay</span>
              </div>
            </a>

            {/* Pill 4: Wishes */}
            <a
              href="#wishes"
              style={{ animationDelay: "2.2s" }}
              className="animate-paper-1 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#142338]/90 hover:bg-[#1c3250] border border-white/20 hover:border-rose-300 backdrop-blur-xl text-xs font-bold text-slate-100 shadow-2xl shadow-black/60 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                <Heart className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-rose-200/70 uppercase tracking-wider font-semibold">
                  Lưu Bút
                </span>
                <span className="font-bold text-white">Gửi Lời Chúc Mừng</span>
              </div>
            </a>
          </div>
        </div>

        {/* --- MOBILE / TABLET ACTION BUTTONS GRID --- */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-md mt-6 lg:hidden z-10">
          <a
            href="#rsvp"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-gradient-to-r from-[#ffe19c] to-[#f5c76c] text-[#142338] font-black text-xs shadow-lg shadow-[#f5c76c]/20 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Xác Nhận RSVP</span>
          </a>
          <a
            href="#wishes"
            className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#142338] border border-white/20 text-white font-bold text-xs active:scale-95 transition-all"
          >
            <Heart className="w-4 h-4 text-rose-400" />
            <span>Gửi Lời Chúc</span>
          </a>
          <a
            href="#venue"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#142338]/80 border border-white/15 text-slate-200 text-xs active:scale-95 transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>Xem Bản Đồ</span>
          </a>
          <button
            onClick={downloadIcsCalendar}
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#142338]/80 border border-white/15 text-slate-200 text-xs active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Lưu Lịch .ICS</span>
          </button>
        </div>

        {/* 3. COUNTDOWN CLOCK CARD UNDERNEATH */}
        <div className="w-full max-w-xl mt-12 z-10">
          <div className="bg-[#111f33]/85 rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-xl text-center">
            
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-sky-200 text-xs font-bold tracking-wide uppercase mb-6">
              <Clock className="w-3.5 h-3.5 text-sky-300" />
              <span>Đồng Hồ Đếm Ngược Đến Ngày Lễ</span>
            </div>

            {/* 4 Clock Digits */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-6">
              {[
                { label: "NGÀY", value: timeLeft.days },
                { label: "GIỜ", value: timeLeft.hours },
                { label: "PHÚT", value: timeLeft.minutes },
                { label: "GIÂY", value: timeLeft.seconds },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#09111c]/90 rounded-2xl p-3 sm:p-4 border border-white/10 shadow-inner flex flex-col items-center justify-center"
                >
                  <span className="text-2xl sm:text-4xl font-serif font-black text-white leading-none">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-sky-200/60 uppercase tracking-widest mt-2">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Date and Hall Info */}
            <div className="space-y-1.5 text-xs sm:text-sm text-sky-100/90 font-medium pt-2 border-t border-white/10">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-sky-300" />
                <span className="font-bold text-white">09:00</span>
                <span>–</span>
                <span className="capitalize">{formattedDate}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sky-200/70 text-xs">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{ceremony.hall || "Khuôn viên Đại học FPT Đà Nẵng"} – {ceremony.venueName || "Đại học FPT Đà Nẵng"}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
