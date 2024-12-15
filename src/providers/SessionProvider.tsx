import {
  useContext,
  createContext,
  type PropsWithChildren,
  useState,
  useEffect,
} from "react";
import { useAtom } from "jotai";
import { authTokenAtom } from "@/stores/auth";

interface SessionContext {
  signIn: (token: string) => void;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<SessionContext>({
  signIn: () => null,
  signOut: () => null,
  session: null,
  isLoading: false,
});

export function SessionProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useAtom(authTokenAtom);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial load
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        signIn: (newToken: string) => {
          setToken(newToken);
        },
        signOut: () => {
          setToken(null);
        },
        session: token,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useSession() {
  const value = useContext(AuthContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }
  return value;
}
