import { Link } from "react-router-dom";
import SmartImage from "../common/SmartImage";
import { useSettings } from "../../context/SettingsContext";

export default function Logo() {
  const { settings } = useSettings();
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${settings.schoolName} - Home`}>
      <SmartImage src="/images/logo.png" alt="GAUS logo" fallbackText="GAUS" className="h-12 w-12 shrink-0 rounded-full" />
      <span className="leading-tight">
        <span className="block max-w-[210px] text-[11px] font-bold uppercase tracking-wide text-brand-800 sm:text-xs">
          {settings.schoolName}
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-widest text-gold-500">
          {settings.shortName} - {settings.country}
        </span>
      </span>
    </Link>
  );
}