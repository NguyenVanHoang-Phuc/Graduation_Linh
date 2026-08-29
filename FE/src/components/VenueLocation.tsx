"use client";

import { CeremonyInfo } from "@/types";
import { MapPin, ExternalLink } from "lucide-react";

interface VenueLocationProps {
  ceremony: CeremonyInfo;
}

export default function VenueLocation({ ceremony }: VenueLocationProps) {
  const mapUrl = ceremony.googleMapUrl || "https://www.google.com/maps/place/%C4%90%E1%BA%A1i+h%E1%BB%8Dc+FPT+%C4%90%C3%A0+N%E1%BA%B5ng";

  return (
    <section id="venue" className="py-8 px-4 sm:px-6">
      <div className="max-w-2xl lg:max-w-3xl mx-auto space-y-8">
        
        {/* ========================================================= */}
        {/* CARD 2: ĐỊA ĐIỂM (MATCHING EXACT IMAGE) */}
        {/* ========================================================= */}
        <div className="steel-card p-6 sm:p-10 md:p-12 text-center transition-all duration-300">
          
          {/* Section Title */}
          <h3 className="text-3xl sm:text-4xl font-black text-[#1c3c5a] uppercase tracking-wide">
            ĐỊA ĐIỂM
          </h3>

          {/* School Name */}
          <h4 className="text-xl sm:text-2xl font-extrabold text-[#1c3c5a] mt-4">
            {ceremony.venueName || "Trường Đại học FPT Đà Nẵng"}
          </h4>

          {/* Full Address */}
          <p className="text-sm sm:text-base text-[#526e88] mt-2 mb-6 max-w-md mx-auto leading-relaxed">
            {ceremony.hall && ceremony.hall !== ceremony.venueName ? `${ceremony.hall}, ` : ""}{ceremony.address || "Trường Đại học FPT Đà Nẵng"}
          </p>

          {/* Direction Pill Button */}
          <div className="mb-8">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#204b73] hover:bg-[#183a5a] text-white font-extrabold text-sm sm:text-base shadow-lg transition-all active:scale-95"
            >
              <MapPin className="w-5 h-5 text-white" />
              <span>Xem chỉ đường</span>
            </a>
          </div>

          {/* Embedded Google Satellite Hybrid Map */}
          <div className="rounded-3xl overflow-hidden border-2 border-[#c3e8fa] shadow-inner relative h-72 sm:h-96 md:h-[420px] w-full bg-slate-100">
            <iframe
              src="https://maps.google.com/maps?q=%C4%90%E1%BA%A1i+h%E1%BB%8Dc+FPT+%C4%90%C3%A0+N%E1%BA%B5ng&t=k&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ Trường Đại học FPT Đà Nẵng"
              className="w-full h-full object-cover"
            />
            {/* Map Open Overlay Badge */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-[#1c3c5a] text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center gap-2 hover:bg-white transition"
            >
              <span>Mở trong Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CARD 3: A CHAPTER WORTH REMEMBERING (MATCHING EXACT IMAGE) */}
        {/* ========================================================= */}
        <div className="steel-card p-6 sm:p-10 md:p-12 text-center transition-all duration-300">
          <h3 className="text-2xl sm:text-3xl font-black text-[#1c3c5a] uppercase tracking-wider">
            A CHAPTER WORTH REMEMBERING
          </h3>

          <p className="font-script text-3xl sm:text-4xl md:text-5xl text-[#204b73] text-center leading-relaxed mt-6 sm:mt-8 px-2 sm:px-6">
            &ldquo;{ceremony.welcomeQuote || "Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!"}&rdquo;
          </p>

          <div className="mt-8 pt-6 border-t border-[#1c3c5a]/10 flex items-center justify-center gap-3 text-sm text-[#526e88] font-bold">
            <span>✨ {ceremony.graduateName || "Đỗ Ngọc Linh"}</span>
            <span>&bull;</span>
            <span>{ceremony.universityName || "Đại học FPT Đà Nẵng"} 2026</span>
          </div>
        </div>

      </div>
    </section>
  );
}
