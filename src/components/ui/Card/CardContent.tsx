import { StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Box } from "../Box";

interface CardContentProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const CardContent = ({ children, style }: CardContentProps) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    content: {
      padding: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
  });

  return (
    <Box direction="column" style={[styles.content, style]}>
      {children}
    </Box>
  );
};
