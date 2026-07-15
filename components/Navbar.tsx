"use client";

import { useState } from "react";
import { NAV_LINKS } from "./hero-assets";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-navy
             bg-white/70 backdrop-blur-md
             supports-[backdrop-filter]:bg-white/60"
    >
      <nav
        className="mx-auto flex h-[60px] max-w-stage items-center justify-between
             px-6 sm:px-8 lg:h-[72px] lg:px-7"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="font-mono text-[20px] font-bold text-navy transition-colors
                     hover:text-blue-accent focus-visible:outline focus-visible:outline-2
                     focus-visible:outline-offset-4 focus-visible:outline-blue-accent"
        >
          Minh Ngọc
        </a>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-10 lg:flex xl:gap-14">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="whitespace-nowrap font-mono text-[20px] font-medium text-navy
                           transition-colors duration-200 hover:text-blue-accent
                           focus-visible:outline focus-visible:outline-2
                           focus-visible:outline-offset-4 focus-visible:outline-blue-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5
                     rounded-md transition-colors hover:bg-navy/5 focus-visible:outline
                     focus-visible:outline-2 focus-visible:outline-blue-accent lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-navy transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-navy transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-navy transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-navy/20 bg-white transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 flex flex-col gap-1 px-6 py-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-3 font-mono text-[20px] font-medium
                           text-navy transition-colors hover:bg-navy/5 hover:text-blue-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
