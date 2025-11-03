"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-colors duration-300",
        scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-[1400px] px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-semibold text-white">Evenjo</div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-white/90">
          <li className="hover:text-white transition">Home</li>
          <li className="hover:text-white transition">Shows</li>
          <li className="hover:text-white transition">Concerts</li>
          <li className="hover:text-white transition">Sports</li>
          <li className="hover:text-white transition">Festivals</li>
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          <div className="text-white/80 text-sm cursor-pointer">Eng ▾</div>
          <Button variant="default" className="bg-purple-600 text-white px-6">
            Signup
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 text-white py-6 px-6 space-y-6">
          <a className="block">Home</a>
          <a className="block">Shows</a>
          <a className="block">Concerts</a>
          <a className="block">Sports</a>
          <a className="block">Festivals</a>
          <Button className="w-full bg-purple-600">Signup</Button>
        </div>
      )}
    </header>
  );
}
