"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data";

const links = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/members/", "Members"],
  ["/events/", "Events"],
  ["/contact/", "Contact"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h.slice(0, -1)));

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="topbar-items">
            <a href={`tel:${site.phone}`}>{site.phone}</a>
            <span>/</span>
            <a href={`tel:${site.phoneAlt}`}>{site.phoneAlt}</a>
            <span>·</span>
            <span>{site.altAddress}</span>
          </div>
          <span className="badge-trust">12A &amp; 80-G Registered Trust</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap bar">
          <Link href="/" onClick={() => setOpen(false)}>
            <img src={site.logo || "/logo.webp"} alt={`${site.name}, ${site.tagline}`} className="logo" />
          </Link>
          <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav className={open ? "nav open" : "nav"}>
            {links.map(([h, n]) => (
              <Link key={h} href={h} className={active(h) ? "on" : ""} onClick={() => setOpen(false)}>
                {n}
              </Link>
            ))}
            <Link href="/donate/" className="btn" onClick={() => setOpen(false)}>
              Donate
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
