"use client";

import { navItems } from "@/data/siteContent";
import BrandLogo from "@/components/BrandLogo";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => setScrolled(latest > 24));
  }, [scrollY]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-navy/90 shadow-2xl shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container-wide flex h-20 items-center justify-between">
        <a href="#anasayfa" className="group flex items-center gap-3" aria-label="Yiğit Yapı ana sayfa">
          <BrandLogo />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
                className="group relative text-sm font-medium text-white/75 transition hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#iletisim"
          className="hidden border border-gold/50 bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-soft lg:inline-flex"
        >
          Teklif Al
        </a>

        <button
          type="button"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          className="grid size-11 place-items-center border border-white/15 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
          >
            <div className="container-wide grid gap-2 py-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-1 py-3 text-base font-medium text-white/80"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#iletisim"
                onClick={() => setOpen(false)}
                className="mt-3 bg-gold px-5 py-4 text-center text-sm font-semibold text-navy"
              >
                Teklif Al
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
