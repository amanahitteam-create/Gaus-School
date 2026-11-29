import { storage } from "./storage/localStorageAdapter";

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
const newId = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function createCrudService(key, seed = [], idPrefix = key) {
  const read = () => {
    const data = storage.get(key);
    if (data === null) {
      storage.set(key, seed);
      return [...seed];
    }
    return data;
  };

  return {
    async getAll() {
      await delay();
      return read();
    },
    async getById(id) {
      await delay();
      return read().find((item) => item.id === id) || null;
    },
    async create(data) {
      await delay();
      const item = { ...data, id: newId(idPrefix) };
      storage.set(key, [item, ...read()]);
      return item;
    },
    async update(id, data) {
      await delay();
      const items = read().map((item) => (item.id === id ? { ...item, ...data, id } : item));
      storage.set(key, items);
      return items.find((item) => item.id === id) || null;
    },
    async remove(id) {
      await delay();
      storage.set(key, read().filter((item) => item.id !== id));
      return true;
    },
    async replaceAll(items) {
      await delay();
      storage.set(key, items);
      return items;
    },
  };
}