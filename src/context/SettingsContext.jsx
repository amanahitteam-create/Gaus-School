import { createContext, useContext, useEffect, useState } from "react";
import { defaultSettings } from "../data/siteContent";
import { settingsService } from "../services/settingsService";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    let active = true;
    settingsService.get().then((data) => active && setSettings(data));
    return () => {
      active = false;
    };
  }, []);

  const updateSettings = async (next) => {
    const saved = await settingsService.save(next);
    setSettings(saved);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}