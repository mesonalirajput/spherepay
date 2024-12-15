import { StyleSheet, Pressable, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Theme } from "@/theme/types";
import { ButtonProvider } from "./ButtonContext";

interface ButtonRootProps {
  children: React.ReactNode;
  variant: "filled" | "outlined" | "ghost";
  color?: "primary" | "success" | "destructive" | "warning";
  size: "sm" | "md" | "lg";
  disabled?: boolean;
  feedback?: "opacity" | "scale" | "none";
  style?: ViewStyle;
  onPress?: () => void;
}

const getVariantStyles = (variant: string, color: string, theme: Theme) => {
  const getColors = (colorType: string) => {
    switch (colorType) {
      case "primary":
        return theme.colors.primary[500];
      case "success":
        return theme.colors.success[500];
      case "destructive":
        return theme.colors.destructive[500];
      case "warning":
        return theme.colors.warning[500];
      default:
        return theme.colors.primary[500];
    }
  };

  const mainColor = getColors(color);

  const variants = {
    filled: {
      backgroundColor: mainColor,
      borderColor: mainColor,
    },
    outlined: {
      backgroundColor: "transparent",
      borderColor: mainColor,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: "transparent",
    },
  }[variant];

  return variants;
};

export const ButtonRoot = ({
  children,
  variant,
  color = "primary",
  size,
  disabled,
  feedback = "opacity",
  style,
  onPress,
}: ButtonRootProps) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    base: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.xs,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      opacity: disabled ? 0.5 : 1,
    },
    sm: {
      height: 36,
      paddingHorizontal: theme.spacing.md,
    },
    md: {
      height: 44,
      paddingHorizontal: theme.spacing.lg,
    },
    lg: {
      height: 52,
      paddingHorizontal: theme.spacing.xl,
    },
  });

  const getFeedbackStyle = (pressed: boolean) => {
    if (disabled || !pressed) return {};

    switch (feedback) {
      case "opacity":
        return { opacity: 0.7 };
      case "scale":
        return { transform: [{ scale: 0.98 }] };
      default:
        return {};
    }
  };

  return (
    <ButtonProvider value={{ variant, color, disabled }}>
      <Pressable
        style={({ pressed }) => [
          styles.base,
          styles[size],
          getVariantStyles(variant, color, theme),
          getFeedbackStyle(pressed),
          style,
        ]}
        disabled={disabled}
        onPress={onPress}
      >
        {children}
      </Pressable>
    </ButtonProvider>
  );
};
