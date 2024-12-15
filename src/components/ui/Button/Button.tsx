import { StyleSheet } from "react-native";
import { ButtonRoot } from "./ButtonRoot";
import { ButtonText } from "./ButtonText";
import { useTheme } from "@/theme/ThemeProvider";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined" | "ghost";
  color?: "primary" | "success" | "destructive" | "warning";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  feedback?: "opacity" | "scale" | "none";
  onPress?: () => void;
}

const Button = ({
  children,
  variant = "filled",
  color = "primary",
  size = "md",
  disabled,
  feedback = "opacity",
  onPress,
}: ButtonProps) => {
  return (
    <ButtonRoot
      variant={variant}
      color={color}
      size={size}
      disabled={disabled}
      feedback={feedback}
      onPress={onPress}
    >
      {children}
    </ButtonRoot>
  );
};

Button.Text = ButtonText;

export { Button };
