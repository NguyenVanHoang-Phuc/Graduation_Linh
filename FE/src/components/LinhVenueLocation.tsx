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
    <section id="venue" className="py-14 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[38px] p-6 sm:p-10 shadow-[0_22px_60px_rgba(30,77,58,0.1)] border border-[#A7C49A]/35 text-center">
        
        {/* Header */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4D3A] uppercase tracking-wider mb-2">
          ĐỊA ĐIỂM
        </h2>

        {/* Venue Name */}
        <h3 className="text-lg sm:text-xl font-extrabold text-[#1E4D3A] mb-1">
          {ceremony.venueName || "Trường Đại học FPT Đà Nẵng"}
        </h3>

        {/* Address subtext */}
        <p className="text-xs sm:text-sm text-[#1E4D3A]/70 font-medium mb-6">
          {ceremony.hall || "Khuôn viên Trường Đại học FPT Đà Nẵng"}, {ceremony.address || "Khu đô thị FPT City, Ngũ Hành Sơn, Đà Nẵng"}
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
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E4D3A] text-white font-bold text-xs sm:text-sm shadow-md hover:bg-[#143729] active:scale-95 transition-all"
          >
            <Navigation className="w-4 h-4 text-[#A7C49A]" />
            <span>Xem chỉ đường Google Maps</span>
          </a>
        </div>

        {/* Embedded Google Map */}
        <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-[#A7C49A]/30 shadow-inner">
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
