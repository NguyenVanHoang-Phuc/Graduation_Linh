"use client";

import { GraduationCap, ChevronDown, MapPin, Download, Sparkles, Heart } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhCoverSectionProps {
  ceremony: CeremonyInfo;
}

export default function LinhCoverSection({ ceremony }: LinhCoverSectionProps) {
  const graduateName = ceremony.graduateName || "Đỗ Ngọc Linh";

  const parseCeremonyDate = (dateStr?: string) => {
    if (!dateStr) return new Date("2026-09-12T09:00:00+07:00");
    if (dateStr.includes("+") || dateStr.endsWith("Z")) {
      return new Date(dateStr);
    }
    return new Date(`${dateStr.replace(" ", "T")}+07:00`);
  };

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
      `SUMMARY:Lễ Tốt Nghiệp - ${graduateName}`,
      `DESCRIPTION:Thư mời tham dự Lễ Tốt Nghiệp của ${graduateName} tại ${ceremony.universityName || "Đại học FPT Đà Nẵng"}.`,
      `LOCATION:${ceremony.hall || "Khuôn viên"}, ${ceremony.venueName || "Đại học FPT Đà Nẵng"}, ${ceremony.address || "Khu đô thị FPT City, Đà Nẵng"}`,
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
    link.setAttribute("download", `Le_Tot_Nghiep_${graduateName.replace(/\s+/g, "_")}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden">
      {/* Background subtle glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-radial from-[#A7C49A]/25 via-transparent to-transparent" />

      {/* Main Wrapper with Center Card & Side Floating Action Pills */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center relative">
        
        <div className="relative w-full flex items-center justify-center">
          
          {/* --- LEFT FLOATING BUTTONS (Nút bay bên trái - Desktop) --- */}
          <div className="hidden lg:flex flex-col gap-6 absolute -left-4 xl:-left-12 top-1/2 -translate-y-1/2 z-20">
            {/* Pill 1: Venue */}
            <a
              href="#venue"
              style={{ animationDelay: "0s" }}
              className="animate-paper-1 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/95 hover:bg-white border border-[#A7C49A]/50 hover:border-[#1E4D3A] backdrop-blur-xl text-xs font-bold text-[#1E4D3A] shadow-xl shadow-[#1E4D3A]/10 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAEFE6] border border-[#A7C49A]/60 flex items-center justify-center text-[#1E4D3A] group-hover:bg-[#1E4D3A] group-hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#1E4D3A]/60 uppercase tracking-wider font-semibold">
                  Địa Điểm
                </span>
                <span className="font-bold text-[#1E4D3A]">Chỉ Đường Google Maps</span>
              </div>
            </a>

            {/* Pill 2: Save Date */}
            <button
              onClick={downloadIcsCalendar}
              style={{ animationDelay: "1.5s" }}
              className="animate-paper-2 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/95 hover:bg-white border border-[#A7C49A]/50 hover:border-[#1E4D3A] backdrop-blur-xl text-xs font-bold text-[#1E4D3A] shadow-xl shadow-[#1E4D3A]/10 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAEFE6] border border-[#A7C49A]/60 flex items-center justify-center text-[#1E4D3A] group-hover:bg-[#1E4D3A] group-hover:text-white transition-colors">
                <Download className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#1E4D3A]/60 uppercase tracking-wider font-semibold">
                  Nhắc Hẹn
                </span>
                <span className="font-bold text-[#1E4D3A]">Lưu Lịch Vào Điện Thoại</span>
              </div>
            </button>
          </div>

          {/* --- CENTER PHONE / FRAME MOCKUP CONTAINER --- */}
          <div className="w-full max-w-[360px] sm:max-w-[400px] bg-white rounded-[44px] p-3.5 sm:p-4 shadow-[0_25px_70px_rgba(30,77,58,0.14)] border border-[#A7C49A]/35 relative flex flex-col items-center z-10">
            
            {/* Inner Content Card */}
            <div className="w-full rounded-[36px] bg-[#F7F7F2]/85 border border-[#A7C49A]/25 pt-6 pb-4 px-4 flex flex-col items-center text-center overflow-hidden">
              
              {/* Graduation Cap Icon */}
              <div className="w-10 h-10 rounded-full bg-[#1E4D3A]/10 border border-[#1E4D3A]/20 flex items-center justify-center text-[#1E4D3A] mb-3 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>

              {/* Title - Max 3 lines as requested */}
              <div className="mb-2">
                <h1 className="text-xl sm:text-2xl font-serif font-black tracking-[0.16em] text-[#1E4D3A] uppercase leading-tight">
                  GRADUATION LETTER
                </h1>
                <p className="text-sm sm:text-base text-[#1E4D3A]/90 mt-1 font-serif">
                  <span className="font-script text-lg sm:text-xl text-[#1E4D3A] font-normal lowercase italic mr-1">from</span>
                  <span className="font-bold tracking-wide">{graduateName}</span>
                </p>
                <p className="text-[11px] sm:text-xs font-semibold tracking-widest text-[#1E4D3A]/70 uppercase mt-1">
                  12.09.2026
                </p>
              </div>

              {/* Main Portrait Frame */}
              <div className="relative w-full aspect-[9/12] mt-3 rounded-[28px] overflow-hidden shadow-lg border border-white/60 group">
                <img
                  src="/linh_main.jpg"
                  alt={`Lễ Tốt Nghiệp - ${graduateName}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle floating bubble effects */}
                <div className="absolute top-6 left-8 w-6 h-6 rounded-full bg-white/25 backdrop-blur-sm border border-white/50 animate-dust pointer-events-none" />
                <div className="absolute top-14 right-10 w-9 h-9 rounded-full bg-white/30 backdrop-blur-sm border border-white/60 animate-dust [animation-delay:1.5s] pointer-events-none" />
                <div className="absolute bottom-16 left-10 w-5 h-5 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 animate-dust [animation-delay:2.5s] pointer-events-none" />

                {/* Bottom Gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Scroll Down / Open Indicator */}
              <a
                href="#invitation"
                className="mt-4 inline-flex flex-col items-center text-[#1E4D3A]/70 hover:text-[#1E4D3A] transition-colors group"
              >
                <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.25em] mb-0.5">
                  SCROLL TO OPEN
                </span>
                <ChevronDown className="w-4 h-4 animate-bounce text-[#1E4D3A]" />
              </a>

            </div>

          </div>

          {/* --- RIGHT FLOATING BUTTONS (Nút bay bên phải - Desktop) --- */}
          <div className="hidden lg:flex flex-col gap-6 absolute -right-4 xl:-right-12 top-1/2 -translate-y-1/2 z-20">
            {/* Pill 3: RSVP Highlight */}
            <a
              href="#rsvp"
              style={{ animationDelay: "0.8s" }}
              className="animate-paper-2 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#1E4D3A] hover:bg-[#143729] text-white font-bold text-xs shadow-xl shadow-[#1E4D3A]/25 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-[#A7C49A]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#A7C49A] uppercase tracking-wider font-bold">
                  Tham Dự
                </span>
                <span className="font-bold text-white">Xác Nhận Tham Dự Ngay</span>
              </div>
            </a>

            {/* Pill 4: Wishes */}
            <a
              href="#wishes"
              style={{ animationDelay: "2.2s" }}
              className="animate-paper-1 group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/95 hover:bg-white border border-[#A7C49A]/50 hover:border-[#1E4D3A] backdrop-blur-xl text-xs font-bold text-[#1E4D3A] shadow-xl shadow-[#1E4D3A]/10 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAEFE6] border border-[#A7C49A]/60 flex items-center justify-center text-[#1E4D3A] group-hover:bg-[#1E4D3A] group-hover:text-white transition-colors">
                <Heart className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#1E4D3A]/60 uppercase tracking-wider font-semibold">
                  Lưu Bút
                </span>
                <span className="font-bold text-[#1E4D3A]">Gửi Lời Chúc Mừng</span>
              </div>
            </a>
          </div>

        </div>

        {/* --- MOBILE ACTION BUTTONS GRID (Nút tác vụ trên Mobile) --- */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-6 lg:hidden z-10">
          <a
            href="#rsvp"
            className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-[#1E4D3A] text-white font-bold text-xs shadow-md shadow-[#1E4D3A]/20 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#A7C49A]" />
            <span>Xác Nhận RSVP</span>
          </a>
          <a
            href="#wishes"
            className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-[#A7C49A]/50 text-[#1E4D3A] font-bold text-xs shadow-sm active:scale-95 transition-all"
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>Gửi Lời Chúc</span>
          </a>
          <a
            href="#venue"
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white border border-[#A7C49A]/40 text-[#1E4D3A] text-xs font-medium active:scale-95 transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-[#1E4D3A]" />
            <span>Xem Bản Đồ</span>
          </a>
          <button
            onClick={downloadIcsCalendar}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white border border-[#A7C49A]/40 text-[#1E4D3A] text-xs font-medium active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#1E4D3A]" />
            <span>Lưu Lịch .ICS</span>
          </button>
        </div>

      </div>
    </section>
  );
}
