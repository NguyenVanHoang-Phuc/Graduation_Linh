import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lễ Tốt Nghiệp - Đỗ Ngọc Linh | FPT University 2026",
  description:
    "Thư mời tham dự Lễ tốt nghiệp đại học của Đỗ Ngọc Linh - Trường Đại học FPT Đà Nẵng.",
  openGraph: {
    title: "Lễ Tốt Nghiệp - Đỗ Ngọc Linh | FPT University 2026",
    description:
      "Thư mời tham dự Lễ tốt nghiệp đại học của Đỗ Ngọc Linh - Trường Đại học FPT Đà Nẵng.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="bg-[#F7F7F2] text-[#1E4D3A] min-h-screen relative antialiased selection:bg-[#A7C49A]/40 selection:text-[#1E4D3A]">
        {/* Subtle decorative background ambient orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#A7C49A]/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-[#A7C49A]/15 rounded-full blur-[130px]" />
          <div className="absolute -bottom-20 left-1/3 w-[450px] h-[450px] bg-[#1E4D3A]/5 rounded-full blur-[120px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
