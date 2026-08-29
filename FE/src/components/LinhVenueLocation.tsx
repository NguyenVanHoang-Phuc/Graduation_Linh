"use client";

import { MapPin, Navigation } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface LinhVenueLocationProps {
  ceremony: CeremonyInfo;
}

export default function LinhVenueLocation({ ceremony }: LinhVenueLocationProps) {
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.856086202492!2d108.25831107579737!3d15.968885884696016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3142116949840599%3A0x365b35580f52e8d5!2zxJDhuqFpIGjhu41jIEZQVCDEkMOgIE7hurVuZw!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s";

  return (
    <section id="venue" className="py-12 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[36px] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 text-center">
        
        {/* Header */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a5f] uppercase tracking-wider mb-3">
          Địa Điểm
        </h2>

        {/* Venue Name */}
        <h3 className="text-lg sm:text-xl font-extrabold text-[#1e3a5f] mb-1">
          {ceremony.venueName || "Trường Đại học FPT Đà Nẵng"}
        </h3>

        {/* Address subtext */}
        <p className="text-xs sm:text-sm text-slate-500 font-medium mb-6">
          {ceremony.hall || "Khuôn viên Trường Đại học FPT Đà Nẵng"}, {ceremony.address || "Trường Đại học FPT Đà Nẵng"}
        </p>

        {/* Action Button */}
        <div className="flex justify-center mb-6">
          <a
            href={
              ceremony.googleMapUrl ||
              "https://www.google.com/maps/place/Đại+học+FPT+Đà+Nẵng/@15.9688859,108.258311,17z"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1e3a5f] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#1e3a5f]/25 hover:bg-[#162c47] active:scale-95 transition-all"
          >
            <MapPin className="w-4 h-4 text-sky-300" />
            <span>Xem chỉ đường</span>
          </a>
        </div>

        {/* Embedded Google Map */}
        <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bản đồ Đại học FPT Đà Nẵng"
          />
        </div>

      </div>
    </section>
  );
}
