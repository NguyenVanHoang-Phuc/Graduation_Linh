"use client";

import { useState } from "react";
import { Heart, User, Send, CheckCircle2 } from "lucide-react";
import { submitWish } from "@/lib/api";

export default function LinhWishesGuestbook() {
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    // Fallbacks if left empty (as requested: non-mandatory)
    const finalSenderName = senderName.trim() || "Người thương mến";
    const finalMessage =
      message.trim() ||
      "Chúc mừng Linh tốt nghiệp xuất sắc! Chúc Linh luôn rạng rỡ, hạnh phúc và gặt hái thật nhiều thành công rực rỡ nhé! 🎓✨";

    try {
      await submitWish({
        senderName: finalSenderName,
        relationship: "Bạn Bè & Người Thân",
        message: finalMessage,
      });

      setSuccessMessage(
        "Lời chúc của bạn đã được gửi thành công đến Linh! Cảm ơn bạn rất nhiều! 💖"
      );
      setSenderName("");
      setMessage("");
    } catch {
      setErrorMessage("Có lỗi xảy ra khi gửi lời chúc. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wishes" className="py-14 px-4 flex flex-col items-center">
      
      {/* Form Card matching Image Part 8 */}
      <div className="w-full max-w-xl bg-white rounded-[38px] p-6 sm:p-10 shadow-[0_22px_60px_rgba(30,77,58,0.1)] border border-[#A7C49A]/35 text-[#1E4D3A]">
        
        {/* Top Heart Icon Badge */}
        <div className="flex justify-center mb-3">
          <div className="w-12 h-12 rounded-full bg-[#EAEFE6] border border-[#A7C49A]/40 flex items-center justify-center text-[#1E4D3A]">
            <Heart className="w-5 h-5 text-[#1E4D3A] fill-[#1E4D3A]/20" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4D3A] text-center tracking-tight mb-2 uppercase">
          SỔ LƯU BÚT CHÚC MỪNG
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[#1E4D3A]/70 text-center max-w-md mx-auto mb-8 font-medium">
          Hãy gửi gắm những lời chúc tốt đẹp nhất đến Đỗ Ngọc Linh nhé!
        </p>

        {successMessage && (
          <div className="p-4 rounded-2xl bg-[#EAEFE6] border border-[#A7C49A] text-[#1E4D3A] text-xs font-semibold text-center mb-6 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1E4D3A]" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center mb-6">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Sender Name - Optional as requested */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1E4D3A] mb-2">
              Tên của bạn <span className="text-xs font-normal text-[#1E4D3A]/50 lowercase">(không bắt buộc)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#1E4D3A]/50">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Ví dụ: anh mình, nhóm bạn thân..."
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-[#FBFBFA] border border-[#A7C49A]/40 text-sm font-medium text-[#1E4D3A] placeholder-[#1E4D3A]/40 focus:outline-none focus:ring-2 focus:ring-[#1E4D3A] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Lời chúc - Optional as requested */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1E4D3A] mb-2">
              Lời chúc <span className="text-xs font-normal text-[#1E4D3A]/50 lowercase">(không bắt buộc)</span>
            </label>
            <div className="relative">
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Viết lời chúc mừng tốt nghiệp gửi đến Linh..."
                className="w-full p-4 rounded-2xl bg-[#FBFBFA] border border-[#A7C49A]/40 text-sm font-medium text-[#1E4D3A] placeholder-[#1E4D3A]/40 focus:outline-none focus:ring-2 focus:ring-[#1E4D3A] focus:border-transparent transition-all resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-2xl bg-[#1E4D3A] hover:bg-[#143729] active:scale-[0.98] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#1E4D3A]/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Gửi Lời Chúc Mừng</span>
              </>
            )}
          </button>
        </form>
      </div>

    </section>
  );
}
