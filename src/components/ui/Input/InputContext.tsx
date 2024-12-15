import { createContext, useContext, useState } from "react";

interface InputContextValue {
  error?: boolean;
  disabled?: boolean;
  focused: boolean;
  setFocused: (focused: boolean) => void;
}

const InputContext = createContext<InputContextValue>({
  focused: false,
  setFocused: () => {},
});

export const useInputContext = () => useContext(InputContext);

interface InputProviderProps {
  children: React.ReactNode;
  error?: boolean;
  disabled?: boolean;
}

export const InputProvider = ({
  children,
  error,
  disabled,
}: InputProviderProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <InputContext.Provider value={{ error, disabled, focused, setFocused }}>
      {children}
    </InputContext.Provider>
  );
};
