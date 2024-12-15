import { atom } from "jotai";
import { storage, STORAGE_KEYS } from "./storage";
import ENV from "@/config/env";

export const API_BASE_URL = "https://api.spherepay.co/v1";

export const authTokenAtom = atom<string>(ENV.SPHERE_API_TOKEN);

export const persistedAuthTokenAtom = atom(
  (get) => get(authTokenAtom),
  async (get, set, newToken: string) => {
    set(authTokenAtom, newToken);
    await storage.setItem(STORAGE_KEYS.AUTH_TOKEN, newToken);
  }
);

export const initializeToken = async () => {
  const storedToken = await storage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (storedToken) {
    return storedToken;
  }
  return ENV.SPHERE_API_TOKEN;
};

export const getHeaders = (token: string | null) => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});
