"use client";

import { useState } from "react";
import { Heart, User, Send } from "lucide-react";
import { submitWish } from "@/lib/api";

export default function LinhWishesGuestbook() {
  const [formData, setFormData] = useState({
    senderName: "",
    relationship: "Bạn Bè",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.senderName.trim() || !formData.message.trim()) {
      setErrorMessage("Vui lòng nhập tên và lời chúc của bạn!");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await submitWish({
        senderName: formData.senderName.trim(),
        relationship: formData.relationship,
        message: formData.message.trim(),
      });

      setSuccessMessage("Lời chúc của bạn đã được gửi thành công! Cảm ơn bạn rất nhiều! ❤️");
      setFormData({
        senderName: "",
        relationship: "Bạn Bè",
        message: "",
      });
    } catch {
      setErrorMessage("Có lỗi xảy ra khi gửi lời chúc. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wishes" className="py-12 px-4 flex flex-col items-center">
      
      {/* Form Card */}
      <div className="w-full max-w-xl bg-white rounded-[36px] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 text-[#1e3a5f]">
        
        {/* Top Icon Badge */}
        <div className="flex justify-center mb-3">
          <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
            <Heart className="w-6 h-6 fill-rose-500" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1e3a5f] text-center tracking-tight mb-2 uppercase">
          Sổ Lưu Bút Chúc Mừng
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-slate-500 text-center max-w-md mx-auto mb-8 font-medium">
          Hãy gửi gắm những lời chúc tốt đẹp nhất đến Đỗ Ngọc Linh nhé!
        </p>

        {successMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold text-center mb-5">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold text-center mb-5">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Sender Name */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
              Tên Của Bạn <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={formData.senderName}
                onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                placeholder="VD: Anh Minh / Nhóm bạn thân"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm"
              />
            </div>
          </div>

          {/* Relationship */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
              Mối Quan Hệ
            </label>
            <select
              value={formData.relationship}
              onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm"
            >
              <option value="Bạn Bè">Bạn Bè</option>
              <option value="Gia Đình">Gia Đình</option>
              <option value="Đồng Nghiệp">Đồng Nghiệp</option>
              <option value="Thầy Cô">Thầy Cô</option>
              <option value="Khác">Khác</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
              Lời Chúc <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Viết lời chúc mừng tốt nghiệp gửi đến Linh..."
                className="w-full p-4 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-2xl bg-[#1e3a5f] hover:bg-[#162c47] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-[#1e3a5f]/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {submitting ? (
              <span>Đang gửi lời chúc...</span>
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
