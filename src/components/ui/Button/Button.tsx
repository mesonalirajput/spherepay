import { ViewStyle } from "react-native";
import { ButtonRoot } from "./ButtonRoot";
import { ButtonText } from "./ButtonText";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined" | "ghost";
  color?: "primary" | "success" | "destructive" | "warning";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  feedback?: "opacity" | "scale" | "none";
  onPress?: () => void;
  style?: ViewStyle;
}

const Button = ({
  children,
  variant = "filled",
  color = "primary",
  size = "md",
  disabled,
  feedback = "opacity",
  onPress,
  style,
}: ButtonProps) => {
  return (
    <ButtonRoot
      variant={variant}
      color={color}
      size={size}
      disabled={disabled}
      feedback={feedback}
      onPress={onPress}
      style={style}
    >
      {children}
    </ButtonRoot>
  );
};

Button.Text = ButtonText;

export { Button };
