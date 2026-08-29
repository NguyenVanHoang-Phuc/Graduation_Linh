"use client";

import { useState } from "react";
import { Sparkles, User, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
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
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    attending: true,
    guestCount: 1,
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên của bạn!");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      await submitRsvp({
        fullName: formData.fullName.trim(),
        phoneNumber: formData.phoneNumber.trim() || undefined,
        email: formData.email.trim() || undefined,
        attendanceStatus: formData.attending ? "Attending" : "NotAttending",
        numberOfGuests: formData.attending ? formData.guestCount : 1,
        notes: formData.notes.trim() || undefined,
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
    <section id="rsvp" className="py-12 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-[36px] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 text-[#1e3a5f]">
        
        {/* Top Icon Badge */}
        <div className="flex justify-center mb-3">
          <div className="w-12 h-12 rounded-full bg-[#f0f6fc] border border-[#d6e6f7] flex items-center justify-center text-[#1e3a5f]">
            <Sparkles className="w-6 h-6 text-sky-500" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1e3a5f] text-center tracking-tight mb-2 uppercase">
          Xác Nhận Tham Dự (RSVP)
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-slate-500 text-center max-w-md mx-auto mb-8 font-medium">
          Sự hiện diện của bạn là niềm vinh hạnh và hạnh phúc to lớn đối với Linh và gia đình!
        </p>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#1e3a5f]">
              Cảm Ơn Bạn Đã Xác Nhận!
            </h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Linh đã nhận được thông tin xác nhận của bạn. Hẹn gặp bạn tại ngày Lễ Tốt Nghiệp nhé!
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  fullName: "",
                  phoneNumber: "",
                  email: "",
                  attending: true,
                  guestCount: 1,
                  notes: "",
                });
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#f0f6fc] text-[#1e3a5f] font-bold text-xs hover:bg-[#e2eef9] transition-all"
            >
              Gửi lại phản hồi khác
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold text-center">
                {errorMessage}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                Họ và Tên Của Bạn <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="VD: Nguyễn Văn A"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm"
                />
              </div>
            </div>

            {/* Phone & Email (2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                  Số Điện Thoại
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="0912..."
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@..."
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm font-medium focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10 shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Attendance Choice */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                Bạn Có Thể Tham Dự Cùng Linh Không? <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: true })}
                  className={`py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                    formData.attending
                      ? "bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Sẽ đến chung vui 🎉
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: false })}
                  className={`py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                    !formData.attending
                      ? "bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Rất tiếc mình bận 💌
                </button>
              </div>
            </div>

            {/* Guest Count */}
            {formData.attending && (
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                  Số Người Tham Dự (Bao Gồm Bạn)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: num })}
                      className={`py-3 rounded-2xl font-extrabold text-sm border transition-all ${
                        formData.guestCount === num
                          ? "bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] mb-2">
                Lời Nhắn Gửi
              </label>
              <div className="relative">
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="VD: Hẹn gặp Linh ngày 12/09 nhé..."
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
                <span>Đang gửi xác nhận...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Gửi Xác Nhận Tham Dự</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </section>
  );
}
