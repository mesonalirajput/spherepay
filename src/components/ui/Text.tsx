import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Theme } from "@/theme/types";

interface TextProps extends RNTextProps {
  variant?: "xs" | "sm" | "md" | "lg" | "xl";
  weight?: keyof Theme["typography"]["weights"];
  color?: string;
}

export const Text = ({
  children,
  variant = "md",
  weight = "regular",
  color,
  style,
  ...props
}: TextProps) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    text: {
      fontSize: theme.typography.sizes[variant],
      fontWeight: theme.typography.weights[weight],
      color: color ?? theme.colors.neutral[900],
    },
  });

  return (
    <RNText style={[styles.text, style]} {...props}>
      {children}
    </RNText>
  );
};
