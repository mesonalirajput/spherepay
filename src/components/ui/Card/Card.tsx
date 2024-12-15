import { Platform, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { CardProvider } from "./CardContext";
import { CardHeader } from "./CardHeader";
import { CardContent } from "./CardContent";
import { CardFooter } from "./CardFooter";
import { Box } from "../Box";

interface CardProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined";
  style?: ViewStyle;
}

const Card = ({ children, variant = "filled", style }: CardProps) => {
  const { theme, mode } = useTheme();

  const styles = StyleSheet.create({
    card: {
      backgroundColor: mode === "dark" ? "#27272a" : theme.colors.neutral[50],
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      overflow: "hidden",
      ...Platform.select({
        ios: {
          shadowColor: theme.colors.neutral[900],
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: mode === "dark" ? 0.3 : 0.1,
          shadowRadius: 3,
        },
        android: {
          elevation: 2,
        },
        web: {
          boxShadow:
            mode === "dark"
              ? "0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3)"
              : "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        },
      }),
    },
  });

  return (
    <CardProvider value={{ variant }}>
      <View style={[styles.card, style]}>{children}</View>
    </CardProvider>
  );
};

Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;

export { Card };
