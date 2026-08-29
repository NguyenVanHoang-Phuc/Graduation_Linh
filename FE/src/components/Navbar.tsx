"use client";

import { CeremonyInfo } from "@/types";
import { GraduationCap } from "lucide-react";

interface NavbarProps {
  ceremony: CeremonyInfo;
}

export default function Navbar({ ceremony }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#2f5172]/95 backdrop-blur-md border-b border-white/15 px-4 sm:px-6 py-3 shadow-md">
      <div className="max-w-3xl lg:max-w-4xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 text-white font-bold text-sm sm:text-base">
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white shadow-xs">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="tracking-wide">{ceremony.graduateName || "Đỗ Ngọc Linh"} &bull; Graduation 2026</span>
        </a>

        <div className="flex items-center gap-2.5">
          <a
            href="#venue"
            className="text-xs sm:text-sm font-bold text-white/90 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition"
          >
            Địa điểm
          </a>
          <a
            href="#rsvp"
            className="text-xs sm:text-sm font-bold bg-white text-[#1c3c5a] px-4 py-1.5 rounded-full shadow-md hover:bg-slate-100 active:scale-95 transition"
          >
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
}
