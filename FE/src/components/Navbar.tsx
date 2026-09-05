"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X, Sparkles, MapPin, Heart } from "lucide-react";
import { CeremonyInfo } from "@/types";

interface NavbarProps {
  ceremony: CeremonyInfo;
}

export default function Navbar({ ceremony }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Địa Điểm & Bản Đồ", href: "#venue", icon: MapPin },
    { name: "Xác Nhận Tham Dự", href: "#rsvp", icon: Sparkles },
    { name: "Gửi Lời Chúc", href: "#wishes", icon: Heart },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#F7F7F2]/90 backdrop-blur-xl border-b border-[#A7C49A]/30 py-3 shadow-md shadow-black/5"
          : "bg-transparent py-4 opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-[#EAEFE6] border border-[#A7C49A]/50 flex items-center justify-center text-[#1E4D3A] shadow-sm group-hover:scale-105 transition-all">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-sm sm:text-base text-[#1E4D3A] tracking-wide">
              {ceremony.graduateName || "Đỗ Ngọc Linh"}
            </span>
            <span className="text-[10px] text-[#1E4D3A]/70 tracking-widest uppercase font-semibold">
              Graduation 2026
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 bg-white/90 backdrop-blur-xl px-5 py-2 rounded-full border border-[#A7C49A]/40 shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#1E4D3A] hover:bg-[#EAEFE6] transition-all"
            >
              <link.icon className="w-3.5 h-3.5 text-[#1E4D3A]" />
              <span>{link.name}</span>
            </a>
          ))}
        </nav>

        {/* Right Action CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#rsvp"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E4D3A] hover:bg-[#143729] text-white text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A7C49A]" />
            <span>Xác Nhận Tham Dự</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white border border-[#A7C49A]/40 text-[#1E4D3A] hover:bg-[#EAEFE6]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F7F2]/95 backdrop-blur-xl border-b border-[#A7C49A]/40 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-[#1E4D3A] hover:bg-[#EAEFE6]"
            >
              <link.icon className="w-4 h-4 text-[#1E4D3A]" />
              <span>{link.name}</span>
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center py-3 rounded-full bg-[#1E4D3A] text-white font-bold text-xs"
          >
            Xác Nhận Tham Dự Ngay
          </a>
        </div>
      )}
    </header>
  );
}
