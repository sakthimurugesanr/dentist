"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Clock,
  Sun,
  ChevronDown,
} from "lucide-react";
import { Tooth } from "./ui/tooth";
import { AnimatePresence, motion } from "motion/react";
import { site, treatments } from "@/data/content";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Treatments", "/treatments"],
  ["Our dentists", "/dentists"],
  ["Pricing", "/pricing"],
  ["Gallery", "/gallery"],
  ["Journal", "/blog"],
  ["Contact", "/contact"],
];
function ThemeSwitch() {
  const { setTheme } = useTheme();
  return (
    <div className="theme-switch">
      <Sun size={16} />
      <label className="sr-only" htmlFor="theme">
        Color theme
      </label>
      <select
        id="theme"
        defaultValue=""
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="" disabled>
          Theme
        </option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  );
}
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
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
            <Clock size={13} /> Hours pending verification{" "}
            <span className="sep">|</span>
            <Link href="/contact">
              Urgent dental concern? Contact us <ArrowUpRight size={13} />
            </Link>
          </span>
        </div>
      </div>
      <header>
        <div className="nav container">
          <Link href="/" aria-label="Smilecraft home" className="brand">
            <span className="brand-icon">
              <Tooth size={29} strokeWidth={1.6} />
            </span>
            <span>
              SMILECRAFT<small>D E N T A L C A R E</small>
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
                  {href === "/treatments" && <ChevronDown size={12} />}
                </Link>
                {href === "/treatments" && (
                  <div className="nav-dropdown">
                    {treatments.map((t) => (
                      <Link key={t.slug} href={`/treatments/${t.slug}`}>
                        {t.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeSwitch />
            <Link className="button small desktop-book" href="/appointments">
              Book a visit <ArrowUpRight size={15} />
            </Link>
            <button
              className="icon-button menu-button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              className="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {[
                ...links,
                ["Appointments", "/appointments"],
                ["Locations", "/locations"],
              ].map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)}>
                  {label}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand">
            <Tooth size={32} />
            <span>
              SMILECRAFT<small>D E N T A L C A R E</small>
            </span>
          </Link>
          <p>
            A thoughtful approach to dentistry.
            <br />A little more reason to smile.
          </p>
          <span className="demo-label">Clinic website demonstration</span>
        </div>
        <div>
          <h4>Explore</h4>
          {[
            ["Our story", "/about"],
            ["Our dentists", "/dentists"],
            ["Smile journal", "/blog"],
            ["Clinic locations", "/locations"],
          ].map(([l, h]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h4>Care for your smile</h4>
          {treatments.slice(2, 6).map((t) => (
            <Link key={t.slug} href={`/treatments/${t.slug}`}>
              {t.title}
            </Link>
          ))}
        </div>
        <div>
          <h4>Let’s connect</h4>
          <Link href="/contact">
            <Phone size={14} /> Contact the clinic <ArrowUpRight size={13} />
          </Link>
          <p>{site.hours}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <Link href="/appointments">Request an appointment →</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Smilecraft Dental Care</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cancellation">Cancellation</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}
