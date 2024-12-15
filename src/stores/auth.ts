import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";
import { storage } from "@/lib/storage";

const atomStorage = createJSONStorage<string | null>(() => storage);

export const authTokenAtom = atomWithStorage<string | null>(
  "auth_token",
  null,
  atomStorage
);

export const isAuthenticatedAtom = atom((get) => !!get(authTokenAtom));
