"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X, Clock } from "lucide-react";
import { BookingTrigger } from "@/components/booking";
import { Tooth } from "./ui/tooth";
import { site } from "@/data/site";
const links = [
  ["Home", "/"],
  ["Treatments", "/#treatments"],
  ["Reviews", "/#reviews"],
  ["Visit & contact", "/#visit"],
  ["FAQs", "/#faq"],
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="announcement">
        <div className="container">
          <span>
            <span className="status-dot" /> Thoughtful dentistry. Personal care.
          </span>
          <span className="announcement-right">
            <Clock size={13} /> {site.hours} <span className="sep">|</span>
            <Link href="/contact">Urgent dental concern? Contact us</Link>
          </span>
        </div>
      </div>
      <header
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menuToggle.current?.focus();
          }
        }}
      >
        <div className="nav container">
          <Link href="/" aria-label="RM Dental Care home" className="brand">
            <span className="brand-icon">
              <Tooth size={29} strokeWidth={1.6} />
            </span>
            <span>
              RM<small>DENTAL CARE</small>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {links.map(([label, href]) => (
              <div className="nav-item" key={href}>
                <Link
                  aria-current={path === href ? "page" : undefined}
                  className={path === href ? "active" : ""}
                  href={href}
                >
                  {label}
                </Link>
              </div>
            ))}
          </nav>
          <div className="nav-actions">
            <BookingTrigger className="button small desktop-book">
              Book a visit
            </BookingTrigger>
            <button
              type="button"
              ref={menuToggle}
              className="icon-button menu-button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mobile-nav"
          >
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <BookingTrigger
              onOpen={() => {
                menuToggle.current?.focus();
                setOpen(false);
              }}
            >
              Book a visit
            </BookingTrigger>
          </nav>
        )}
      </header>
    </>
  );
}
