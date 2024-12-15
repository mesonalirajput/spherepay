import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// For web platform, use localStorage as fallback
const webStorage = {
  async getItem(key: string) {
    return localStorage.getItem(key);
  },
  async setItem(key: string, value: string) {
    return localStorage.setItem(key, value);
  },
  async removeItem(key: string) {
    return localStorage.removeItem(key);
  },
};

// Use the appropriate storage based on platform
export const storage =
  Platform.OS === "web"
    ? webStorage
    : {
        getItem: SecureStore.getItemAsync,
        setItem: SecureStore.setItemAsync,
        removeItem: SecureStore.deleteItemAsync,
      };

export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
} as const;
