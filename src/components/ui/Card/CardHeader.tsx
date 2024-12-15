import { StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Box } from "../Box";

interface CardHeaderProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const CardHeader = ({ children, style }: CardHeaderProps) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    header: {
      padding: theme.spacing.md,
      //   paddingVertical: theme.spacing.sm,
    },
  });

  return (
    <Box
      direction="row"
      justify="between"
      align="center"
      style={[styles.header, style]}
    >
      {children}
    </Box>
  );
};
