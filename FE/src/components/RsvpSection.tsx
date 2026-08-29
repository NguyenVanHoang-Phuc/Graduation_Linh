"use client";

import { useState } from "react";
import { CeremonyInfo, AttendanceStatus } from "@/types";
import { submitRsvp } from "@/lib/api";
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";

interface RsvpSectionProps {
  ceremony: CeremonyInfo;
  onRsvpSuccess?: () => void;
}

export default function RsvpSection({ ceremony, onRsvpSuccess }: RsvpSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus>("Attending");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên của bạn.");
      return;
    }
    setLoading(true);
    setErrorMessage("");

    try {
      const res = await submitRsvp({
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim() || undefined,
        email: email.trim() || undefined,
        attendanceStatus,
        numberOfGuests: attendanceStatus === "NotAttending" ? 0 : numberOfGuests,
        notes: notes.trim() || undefined,
      });

      if (res.success && res.data) {
        setSubmittedCode(res.data.checkInCode);
        if (onRsvpSuccess) onRsvpSuccess();
      } else {
        setErrorMessage(res.message || "Có lỗi xảy ra, vui lòng thử lại.");
      }
    } catch {
      setErrorMessage("Không thể kết nối đến máy chủ. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="py-8 px-4 sm:px-6">
      <div className="max-w-2xl lg:max-w-3xl mx-auto">
        <div className="steel-card p-6 sm:p-10 md:p-12">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#eef6fb] text-[#204b73] mb-4 shadow-inner">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#1c3c5a] uppercase tracking-wide">
              XÁC NHẬN THAM DỰ (RSVP)
            </h3>
            <p className="text-xs sm:text-sm text-[#526e88] mt-2 max-w-md mx-auto">
              Sự hiện diện của bạn là niềm vinh hạnh và hạnh phúc to lớn đối với Linh và gia đình!
            </p>
          </div>

          {submittedCode ? (
            <div className="bg-[#f0fdf4] border border-green-200 rounded-3xl p-8 text-center space-y-5 animate-in fade-in zoom-in-95">
              <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-green-800">
                  Gửi xác nhận thành công!
                </h4>
                <p className="text-sm text-green-700 mt-1.5">
                  Cảm ơn bạn <span className="font-bold">{fullName}</span> đã gửi phản hồi tham dự.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-green-100 shadow-md max-w-sm mx-auto">
                <span className="text-xs text-slate-500 font-semibold block uppercase tracking-wider">
                  MÃ VÉ MỜI CỦA BẠN
                </span>
                <span className="text-3xl font-black text-[#1c3c5a] tracking-widest block mt-1.5">
                  {submittedCode}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedCode(null);
                  setFullName("");
                  setPhoneNumber("");
                  setNotes("");
                }}
                className="text-sm text-[#204b73] font-bold hover:underline pt-2 block mx-auto"
              >
                Gửi phản hồi khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                  {errorMessage}
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                  Họ và tên của bạn <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="VD: Nguyễn Văn A"
                    className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                  />
                </div>
              </div>

              {/* Phone & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                    Số điện thoại
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="0912..."
                      className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@..."
                      className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                    />
                  </div>
                </div>
              </div>

              {/* Attendance Options */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2.5">
                  Bạn có thể tham dự cùng Linh không? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "Attending", title: "Sẽ đến chung vui 🎉" },
                    { id: "NotAttending", title: "Rất tiếc mình bận 💌" },
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setAttendanceStatus(opt.id as AttendanceStatus)}
                      className={`p-4 rounded-2xl text-center border text-sm font-bold transition-all ${
                        attendanceStatus === opt.id
                          ? "bg-[#204b73] text-white border-[#204b73] shadow-md scale-[1.02]"
                          : "bg-[#f8fbfe] text-[#1c3c5a] border-[#c3e8fa] hover:bg-[#eef6fb]"
                      }`}
                    >
                      {opt.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Number of Guests */}
              {attendanceStatus !== "NotAttending" && (
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                    Số người tham dự (Bao gồm bạn)
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        type="button"
                        key={num}
                        onClick={() => setNumberOfGuests(num)}
                        className={`flex-1 py-3 rounded-2xl text-sm font-bold border transition-all ${
                          numberOfGuests === num
                            ? "bg-[#204b73] text-white border-[#204b73] shadow-md scale-105"
                            : "bg-[#f8fbfe] text-[#1c3c5a] border-[#c3e8fa] hover:bg-[#eef6fb]"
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
                <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                  Lời nhắn gửi
                </label>
                <div className="relative">
                  <MessageSquare className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-3.5" />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="VD: Hẹn gặp Linh ngày 12/09 nhé..."
                    className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full bg-[#204b73] hover:bg-[#183a5a] text-white font-extrabold text-base shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 mt-4"
              >
                {loading ? (
                  <span>Đang gửi xác nhận...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Gửi Xác Nhận Tham Dự</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
