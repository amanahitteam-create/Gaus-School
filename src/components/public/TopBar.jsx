import { useSettings } from "../../context/SettingsContext";

export default function TopBar() {
  const { settings } = useSettings();
  return (
    <div className="bg-brand-900 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[10px] font-semibold tracking-wider sm:px-6 sm:text-xs lg:px-8">
        <span className="truncate">{settings.topBar.left}</span>
        <span className="hidden shrink-0 text-gold-400 sm:block">{settings.topBar.right}</span>
      </div>
    </div>
  );
}