import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";
import { storage } from "@/lib/storage";

const atomStorage = createJSONStorage<string | null>(() => ({
  getItem: async (key: string) => {
    const value = await storage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  setItem: async (key: string, value: unknown) => {
    await storage.setItem(key, JSON.stringify(value));
  },
  removeItem: async (key: string) => {
    await storage.removeItem(key);
  },
}));

export const authTokenAtom = atomWithStorage<string | null>(
  "auth_token",
  null,
  atomStorage
);

export const isAuthenticatedAtom = atom((get) => !!get(authTokenAtom));
