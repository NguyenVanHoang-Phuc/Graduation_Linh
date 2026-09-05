"use client";

import { useState } from "react";
import { Sparkles, User, CheckCircle2 } from "lucide-react";
import { CeremonyInfo } from "@/types";
import { submitRsvp } from "@/lib/api";

interface LinhRsvpSectionProps {
  ceremony: CeremonyInfo;
  onRsvpSuccess?: () => void;
}

export default function LinhRsvpSection({
  ceremony,
  onRsvpSuccess,
}: LinhRsvpSectionProps) {
  const [fullName, setFullName] = useState("");
  const [attending, setAttending] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên của bạn!");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      await submitRsvp({
        fullName: fullName.trim(),
        attendanceStatus: attending ? "Attending" : "NotAttending",
        numberOfGuests: 1,
      });

      setSubmitted(true);
      if (onRsvpSuccess) onRsvpSuccess();
    } catch {
      setErrorMessage("Có lỗi xảy ra khi gửi RSVP. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="py-14 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[38px] p-6 sm:p-10 shadow-[0_22px_60px_rgba(30,77,58,0.1)] border border-[#A7C49A]/35 text-[#1E4D3A]">
        
        {/* Top Icon Badge */}
        <div className="flex justify-center mb-3">
          <div className="w-12 h-12 rounded-full bg-[#EAEFE6] border border-[#A7C49A]/40 flex items-center justify-center text-[#1E4D3A]">
            <Sparkles className="w-5 h-5 text-[#1E4D3A]" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4D3A] text-center tracking-tight mb-2 uppercase">
          XÁC NHẬN THAM DỰ (RSVP)
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[#1E4D3A]/70 text-center max-w-md mx-auto mb-8 font-medium">
          Sự hiện diện của bạn là niềm vinh hạnh và hạnh phúc to lớn đối với Linh và gia đình!
        </p>

        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#EAEFE6] flex items-center justify-center text-[#1E4D3A] mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#1E4D3A] mb-2">
              {attending
                ? "Cảm ơn bạn đã xác nhận tham dự! 🎉"
                : "Cảm ơn bạn đã phản hồi! 💖"}
            </h3>
            <p className="text-xs sm:text-sm text-[#1E4D3A]/70 max-w-sm mb-6">
              {attending
                ? `Linh rất háo hức được đón tiếp ${fullName} trong ngày Lễ tốt nghiệp 12/09/2026!`
                : `Dù rất tiếc nhưng Linh luôn trân trọng tình cảm của ${fullName}! Chúc bạn luôn an lành.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFullName("");
                setAttending(true);
              }}
              className="px-6 py-2.5 rounded-full border border-[#1E4D3A] text-[#1E4D3A] text-xs font-bold hover:bg-[#EAEFE6] transition-all"
            >
              Gửi lại phản hồi khác
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
                {errorMessage}
              </div>
            )}

            {/* Field 1: Họ và tên của bạn */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E4D3A] mb-2">
                Họ và tên của bạn <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#1E4D3A]/50">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-[#FBFBFA] border border-[#A7C49A]/40 text-sm font-medium text-[#1E4D3A] placeholder-[#1E4D3A]/40 focus:outline-none focus:ring-2 focus:ring-[#1E4D3A] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Field 2: Bạn có thể tham dự cùng Linh không? */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E4D3A] mb-2.5">
                Bạn có thể tham dự cùng Linh không? <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`py-3.5 px-3 rounded-2xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-1.5 ${
                    attending
                      ? "bg-[#1E4D3A] text-white border-[#1E4D3A] shadow-md scale-[1.02]"
                      : "bg-[#FBFBFA] text-[#1E4D3A]/80 border-[#A7C49A]/40 hover:bg-[#EAEFE6]"
                  }`}
                >
                  <span>Sẽ đến chung vui 🎉</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`py-3.5 px-3 rounded-2xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-1.5 ${
                    !attending
                      ? "bg-[#1E4D3A] text-white border-[#1E4D3A] shadow-md scale-[1.02]"
                      : "bg-[#FBFBFA] text-[#1E4D3A]/80 border-[#A7C49A]/40 hover:bg-[#EAEFE6]"
                  }`}
                >
                  <span>Rất tiếc mình bận 🥺</span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl bg-[#1E4D3A] hover:bg-[#143729] active:scale-[0.98] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#1E4D3A]/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <span>Gửi Xác Nhận Tham Dự</span>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
}
