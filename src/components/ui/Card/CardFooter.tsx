import { StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Box } from "../Box";

interface CardFooterProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const CardFooter = ({ children, style }: CardFooterProps) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    footer: {
      padding: theme.spacing.md,
    },
  });

  return (
    <Box
      direction="row"
      justify="between"
      align="center"
      style={[styles.footer, style]}
    >
      {children}
    </Box>
  );
};
