import { createContext, useContext } from "react";

interface ButtonContextValue {
  variant: "filled" | "outlined" | "ghost";
  color?: "primary" | "success" | "destructive" | "warning";
  disabled?: boolean;
}

const ButtonContext = createContext<ButtonContextValue | undefined>(undefined);

export const ButtonProvider = ButtonContext.Provider;

export const useButtonContext = () => {
  const context = useContext(ButtonContext);
  if (!context) {
    throw new Error("useButtonContext must be used within a ButtonProvider");
  }
  return context;
};
