"use client";

import { Sparkles } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhChapterQuoteProps {
  ceremony: CeremonyInfo;
}

export default function LinhChapterQuote({ ceremony }: LinhChapterQuoteProps) {
  return (
    <section className="py-12 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[36px] p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 text-center relative overflow-hidden">
        
        {/* Header */}
        <h2 className="text-sm sm:text-base font-extrabold tracking-[0.2em] text-[#1e3a5f] uppercase mb-8">
          A Chapter Worth Remembering
        </h2>

        {/* Cursive Quote Text */}
        <div className="my-6 px-2">
          <p className="font-script text-2xl sm:text-3xl lg:text-[32px] text-[#1e3a5f] leading-relaxed font-normal tracking-wide">
            “Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!”
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#1e3a5f]/80">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{ceremony.graduateName || "Đỗ Ngọc Linh"}</span>
          <span>•</span>
          <span>{ceremony.universityName || "Trường Đại học FPT Đà Nẵng"} 2026</span>
        </div>

      </div>
    </section>
  );
}
