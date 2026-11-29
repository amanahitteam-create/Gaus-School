import { storage } from "./storage/localStorageAdapter";
import { defaultSettings } from "../data/siteContent";

export const settingsService = {
  async get() {
    return storage.get("settings", defaultSettings);
  },
  async save(settings) {
    storage.set("settings", settings);
    return settings;
  },
  async reset() {
    storage.remove("settings");
    return defaultSettings;
  },
};