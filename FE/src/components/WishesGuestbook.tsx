"use client";

import { useEffect, useState } from "react";
import { GraduationWish } from "@/types";
import { fetchWishes, likeWish, submitWish } from "@/lib/api";
import { Heart, MessageSquare, Send, User } from "lucide-react";

export default function WishesGuestbook() {
  const [wishes, setWishes] = useState<GraduationWish[]>([]);
  const [senderName, setSenderName] = useState("");
  const [relationship, setRelationship] = useState("Bạn Bè");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const loadWishes = async () => {
    const data = await fetchWishes(1, 20);
    setWishes(data.items || []);
  };

  useEffect(() => {
    loadWishes();
  }, []);

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      const res = await submitWish({
        senderName: senderName.trim(),
        relationship,
        message: message.trim(),
        avatarBgColor: "#3b82f6",
        emoji: "🎓",
      });
      if (res.success) {
        setSuccess(true);
        setMessage("");
        loadWishes();
        setTimeout(() => setSuccess(false), 4000);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likesCount: w.likesCount + 1 } : w))
    );
    await likeWish(id);
  };

  return (
    <section id="wishes" className="py-8 px-4 sm:px-6">
      <div className="max-w-2xl lg:max-w-3xl mx-auto space-y-8">
        
        {/* Form Card */}
        <div className="steel-card p-6 sm:p-10 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#eef6fb] text-[#204b73] mb-4 shadow-inner">
              <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#1c3c5a] uppercase tracking-wide">
              SỔ LƯU BÚT CHÚC MỪNG
            </h3>
            <p className="text-xs sm:text-sm text-[#526e88] mt-2">
              Hãy gửi gắm những lời chúc tốt đẹp nhất đến Đỗ Ngọc Linh nhé!
            </p>
          </div>

          <form onSubmit={handleSendWish} className="space-y-4 sm:space-y-5">
            {success && (
              <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 text-sm font-bold text-center">
                ✨ Lời chúc của bạn đã được gửi thành công!
              </div>
            )}

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                Tên của bạn <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="VD: Anh Minh / Nhóm bạn thân"
                  className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                Mối quan hệ
              </label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl px-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
              >
                <option value="Bạn Bè">Bạn Bè</option>
                <option value="Bạn Đại Học FPT">Bạn Đại Học FPT</option>
                <option value="Gia Đình">Gia Đình</option>
                <option value="Đồng Nghiệp">Đồng Nghiệp</option>
                <option value="Thầy Cô">Thầy Cô</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#1c3c5a] uppercase tracking-wider mb-2">
                Lời chúc <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MessageSquare className="w-5 h-5 text-[#7b9ab8] absolute left-4 top-3.5" />
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Viết lời chúc mừng tốt nghiệp gửi đến Linh..."
                  className="w-full bg-[#f8fbfe] border border-[#c3e8fa] rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#1c3c5a] placeholder-slate-400 focus:outline-none focus:border-[#204b73] focus:ring-2 focus:ring-[#204b73]/20 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#204b73] hover:bg-[#183a5a] text-white font-extrabold text-base shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
              <span>{submitting ? "Đang gửi..." : "Gửi Lời Chúc Mừng"}</span>
            </button>
          </form>
        </div>

        {/* Wishes List */}
        <div className="space-y-4">
          <h4 className="text-center text-sm font-extrabold text-white uppercase tracking-wider">
            Lời chúc từ mọi người ({wishes.length})
          </h4>

          {wishes.map((item) => (
            <div
              key={item.id}
              className="steel-card-subtle p-5 sm:p-6 border border-white/40 space-y-3 text-left shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#204b73] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                    {item.senderName ? item.senderName.charAt(0).toUpperCase() : "L"}
                  </div>
                  <div>
                    <span className="font-bold text-sm sm:text-base text-[#1c3c5a] block">
                      {item.senderName}
                    </span>
                    <span className="text-xs text-[#526e88]">
                      {item.relationship}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleLike(item.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs sm:text-sm font-bold border border-rose-200 transition active:scale-95"
                >
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  <span>{item.likesCount}</span>
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#2b4966] leading-relaxed pt-1">
                {item.message}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
