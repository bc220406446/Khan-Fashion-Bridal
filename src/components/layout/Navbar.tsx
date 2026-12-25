"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CloseIcon,
  InstagramIcon,
  MenuIcon,
  WhatsAppIcon,
} from "@/components/icons/LuxuryIcons";
import { BRAND_CONFIG, buildWhatsAppUrl } from "@/config/brand";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections?category=bridal" },
  { label: "Walima", href: "/collections?category=walima" },
  { label: "Video Atelier", href: "/#video-showcase" },
  { label: "Appointments", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
        isHome && !scrolled && !mobileOpen
          ? "border-b border-gold/15 bg-gradient-to-b from-obsidian/85 to-transparent text-ivory"
          : "border-b border-border-hairline bg-obsidian/95 text-ivory backdrop-blur-md shadow-[0_8px_30px_-10px_rgba(0,0,0,0.8)]"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* New Dark-Gold Luxury Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none"
          aria-label="Khan Fashion Bridal Home"
        >
          <Image
            src="/images/brand/khan-bridal-logo.jpg"
            alt="Khan Fashion Bridal"
            width={160}
            height={160}
            priority
            className="h-14 w-14 rounded-sm object-cover sm:h-16 sm:w-16"
          />
          <div className="hidden sm:block">
            <p className="font-serif text-lg tracking-[0.26em] text-gold-light">
              KHAN
            </p>
            <p className="text-[9px] uppercase tracking-[0.3em] text-muted-taupe">
              Fashion Bridal
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.22em] text-ivory/80 transition-colors duration-200 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Khan Fashion Bridal on Instagram"
            className="p-2 text-ivory/80 transition-colors hover:text-gold"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href={buildWhatsAppUrl(
              "Hello Khan Fashion Bridal, I would like to inquire about your bridal collections."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-gold/60 bg-gold/10 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-all duration-300 hover:border-gold hover:bg-gold hover:text-obsidian"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Inquire</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="p-2 text-ivory lg:hidden"
        >
          {mobileOpen ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border-hairline bg-obsidian px-6 py-8 text-ivory lg:hidden">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border-hairline pb-3 font-serif text-2xl text-ivory transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl(
                "Hello Khan Fashion Bridal, I would like to book a bridal consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-gold px-5 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-obsidian"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Inquire on WhatsApp</span>
            </a>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 border border-gold/40 px-5 py-3 text-xs uppercase tracking-[0.22em] text-ivory"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
