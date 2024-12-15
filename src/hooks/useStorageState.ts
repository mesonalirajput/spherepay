import { storage } from "@/lib/storage";
import { useCallback, useEffect, useState } from "react";

export function useStorageState(key: string) {
  const [state, setState] = useState<[boolean, string | null]>([true, null]);

  useEffect(() => {
    storage.getItem(key).then((value) => {
      setState([false, value]);
    });
  }, [key]);

  const setValue = useCallback(
    (value: string | null) => {
      setState([false, value]);

      if (value === null) {
        storage.removeItem(key);
      } else {
        storage.setItem(key, value);
      }
    },
    [key]
  );

  return [state, setValue] as const;
}
