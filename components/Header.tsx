"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

/** RegDecode logo — "Decode Brackets" mark chosen by Sam (31 Dec 2026). */
export function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <defs>
        <linearGradient id="regdecode-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c4a6e" />
          <stop offset="1" stopColor="#082f49" />
        </linearGradient>
      </defs>
      <rect width="68" height="68" rx="16" fill="url(#regdecode-logo-bg)" />
      <path
        d="M24 18 L13 34 L24 50"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 18 L55 34 L44 50"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="34" r="5" fill="#ffd500" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="RegDecode home">
      <LogoMark />
      <span>
        <span className="logo-word">
          Reg<span className="x">Decode</span>
        </span>
        <span className="logo-sub">UK Car Checks</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <b>Buying a used car?</b> Check its history before you pay a deposit.
          </span>
          <span>regdecode.site</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Logo />
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
            <Link href="/#what-we-check" onClick={close}>What we check</Link>
            <Link href="/sample-report" onClick={close}>Sample report</Link>
            <Link href="/pricing" onClick={close}>Pricing</Link>
            <Link href="/faq" onClick={close}>FAQ</Link>
            <Link href="/contact" onClick={close}>Contact</Link>
            <Link className="btn btn-primary btn-sm" href="/#check" onClick={close}>
              Check a car
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
