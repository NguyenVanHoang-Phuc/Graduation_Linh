"use client";

import { Sparkles } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhChapterQuoteProps {
  ceremony: CeremonyInfo;
}

export default function LinhChapterQuote({ ceremony }: LinhChapterQuoteProps) {
  const graduateName = ceremony.graduateName || "Đỗ Ngọc Linh";

  return (
    <section className="py-14 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[38px] p-8 sm:p-12 shadow-[0_20px_50px_rgba(30,77,58,0.1)] border border-[#A7C49A]/35 text-center relative overflow-hidden">
        
        {/* Decorative corner light accents */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#A7C49A]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#1E4D3A]/5 rounded-full blur-2xl pointer-events-none" />

        {/* Section Header */}
        <h2 className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#1E4D3A] uppercase mb-8 font-sans">
          A CHAPTER WORTH REMEMBERING
        </h2>

        {/* Cursive Quote Text in Cormorant Garamond Italic as requested */}
        <div className="my-6 px-2 sm:px-4">
          <p className="font-cormorant italic font-normal text-xl sm:text-2xl md:text-[25px] text-[#1E4D3A] leading-[1.8] tracking-wide text-justify sm:text-center">
            “Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!”
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-10 pt-6 border-t border-[#A7C49A]/30 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#1E4D3A]/80">
          <Sparkles className="w-4 h-4 text-[#1E4D3A]" />
          <span>{graduateName}</span>
          <span className="text-[#A7C49A]">•</span>
          <span>{ceremony.universityName || "Trường Đại học FPT Đà Nẵng"} 2026</span>
        </div>

      </div>
    </section>
  );
}
