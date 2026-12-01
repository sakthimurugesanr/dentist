"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Clock } from "lucide-react";
import { BookingTrigger } from "@/components/booking";
import { Tooth } from "./ui/tooth";
import { site } from "@/data/site";
const links = [
  ["About", "/about"],
  ["Treatments", "/#treatments"],
  ["Dental team", "/dentists"],
  ["Visit", "/#visit"],
  ["Contact", "/contact"],
];
function NavigationLink({
  href,
  label,
  path,
  onClick,
}: {
  href: string;
  label: string;
  path: string;
  onClick?: () => void;
}) {
  if (href.startsWith("/#")) {
    return (
      <a href={path === "/" ? href.slice(1) : href} onClick={onClick}>
        {label}
      </a>
    );
  }
  return (
    <Link
      aria-current={path === href ? "page" : undefined}
      className={path === href ? "active" : undefined}
      href={href}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="hamburger-icon" aria-hidden="true">
      <span className={`hamburger-bar top${open ? " open" : ""}`} />
      <span className={`hamburger-bar mid${open ? " open" : ""}`} />
      <span className={`hamburger-bar bot${open ? " open" : ""}`} />
    </span>
  );
}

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
          <span>Anupparpalayam Pudur, Tiruppur</span>
          <span className="announcement-right">
            <Clock size={13} aria-hidden="true" /> {site.hours}{" "}
            <span className="sep">|</span>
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
          <Link href="/" className="brand">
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
                <NavigationLink href={href} label={label} path={path} />
              </div>
            ))}
          </nav>
          <div className="nav-actions">
            <BookingTrigger className="button small desktop-book">
              Book appointment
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
              <HamburgerIcon open={open} />
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mobile-nav"
          >
            {links.map(([label, href], index) => (
              <NavigationLink
                key={href}
                href={href}
                label={label}
                path={path}
                onClick={() => setOpen(false)}
              />
            ))}
            <BookingTrigger
              onOpen={() => {
                menuToggle.current?.focus();
                setOpen(false);
              }}
            >
              Book appointment
            </BookingTrigger>
          </nav>
        )}
      </header>
    </>
  );
}
