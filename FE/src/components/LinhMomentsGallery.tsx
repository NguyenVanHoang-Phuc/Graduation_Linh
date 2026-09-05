"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhMomentsGalleryProps {
  ceremony: CeremonyInfo;
}

export default function LinhMomentsGallery({ ceremony }: LinhMomentsGalleryProps) {
  const photos = [
    "/linh_1.jpg",
    "/linh_2.jpg",
    "/linh_3.jpg",
    "/linh_main.jpg",
  ];

  const [activePhoto, setActivePhoto] = useState(photos[0]);
  const graduateName = ceremony.graduateName || "Đỗ Ngọc Linh";

  return (
    <section className="py-14 px-4 flex flex-col items-center justify-center overflow-hidden">
      
      {/* --- Section Transition Header matching Image 4 --- */}
      <div className="flex flex-col items-center mb-8">
        <span className="text-xs sm:text-sm font-black tracking-[0.3em] text-[#1E4D3A] uppercase font-serif">
          MOMENTS TO REMEMBER
        </span>
        {/* Vertical decorative connector line */}
        <div className="w-[1.5px] h-8 bg-gradient-to-b from-[#1E4D3A] to-[#A7C49A] mt-2 mb-1" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#A7C49A]" />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-4xl flex items-center justify-center">
        
        {/* FILMSTRIP + PHOTO CARD */}
        <div className="flex items-center gap-2 sm:gap-3.5 bg-[#143729] p-2.5 sm:p-4 rounded-[36px] border border-[#A7C49A]/30 shadow-[0_25px_60px_rgba(20,55,41,0.25)] relative max-w-full">
          
          {/* Filmstrip column on the left */}
          <div className="flex flex-col gap-2 py-3 px-1.5 bg-[#0d241b] rounded-2xl border-x-4 border-dashed border-[#A7C49A]/40">
            {photos.map((src, index) => (
              <button
                key={index}
                onClick={() => setActivePhoto(src)}
                className={`w-12 h-16 sm:w-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  activePhoto === src
                    ? "border-[#A7C49A] scale-105 shadow-md shadow-[#A7C49A]/40"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`Khoảnh khắc ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main Portrait Frame */}
          <div className="relative w-[270px] sm:w-[380px] md:w-[420px] aspect-[9/13] rounded-[26px] overflow-hidden bg-slate-900 shadow-2xl group">
            <img
              src={activePhoto}
              alt={graduateName}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />

            {/* Floating Bubbles Accent */}
            <div className="absolute top-8 left-10 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 animate-dust pointer-events-none" />
            <div className="absolute top-20 right-12 w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm border border-white/50 animate-dust [animation-delay:1.2s] pointer-events-none" />
            <div className="absolute bottom-24 left-14 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 animate-dust [animation-delay:2.2s] pointer-events-none" />

            {/* Graduate Name Badge (Bottom-Left) */}
            <div className="absolute bottom-4 left-4 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d241b]/85 backdrop-blur-md border border-[#A7C49A]/30 text-xs sm:text-sm font-bold text-white shadow-xl">
                <span>{graduateName}</span>
                <span className="text-[#A7C49A]">🎓</span>
                <span className="text-[#A7C49A] font-semibold">FPTU 2026</span>
              </div>
            </div>

            {/* Download Icon (Bottom-Right) */}
            <div className="absolute bottom-4 right-4 z-10">
              <a
                href={activePhoto}
                download="do_ngoc_linh_tot_nghiep.jpg"
                target="_blank"
                className="w-9 h-9 rounded-full bg-white/90 text-[#143729] flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 active:scale-95 transition-all"
                aria-label="Tải ảnh kỷ niệm"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
