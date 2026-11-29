import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, admissionInfoLink } from "../../data/navLinks";

const desktopLink = ({ isActive }) =>
  `border-b-2 py-2 text-sm font-medium transition-colors ${
    isActive ? "border-gold-500 text-brand-800" : "border-transparent text-slate-700 hover:text-brand-700"
  }`;

const mobileLink = ({ isActive }) =>
  `block rounded-md px-3 py-2.5 text-sm font-medium ${
    isActive ? "bg-brand-700 text-white" : "text-slate-700 hover:bg-cream"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            <NavLink key={l.label} to={l.to} end={l.to === "/"} className={desktopLink}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to={admissionInfoLink.to}
          className="hidden rounded-md border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-700 hover:text-white lg:inline-flex"
        >
          {admissionInfoLink.label}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-brand-800 hover:bg-cream lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-slate-200 px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to} end={l.to === "/"} onClick={close} className={mobileLink}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to={admissionInfoLink.to}
                onClick={close}
                className="mt-2 block rounded-md border border-brand-700 px-3 py-2.5 text-center text-sm font-semibold text-brand-800"
              >
                {admissionInfoLink.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}