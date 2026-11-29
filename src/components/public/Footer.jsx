import { Link } from "react-router-dom";
import { useSettings } from "../../context/SettingsContext";
import { footerColumns } from "../../data/navLinks";

export default function Footer() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="font-serif text-2xl font-bold">{settings.shortName}</p>
          <p className="mt-1 text-sm font-semibold">{settings.schoolName}</p>
          <p className="mt-2 max-w-xs text-xs text-white/70">{settings.footerTagline}</p>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-400">{col.title}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-400">Get in Touch</h3>
          <ul className="mt-3 space-y-2 break-words text-sm text-white/80">
            <li>{settings.contact.address}</li>
            <li>{settings.contact.phone}</li>
            <li>{settings.contact.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/60">
        © {year} {settings.schoolName}. All rights reserved.
      </div>
    </footer>
  );
}