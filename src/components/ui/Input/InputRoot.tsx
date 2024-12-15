import { StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { InputProvider, useInputContext } from "./InputContext";
import { Box } from "@/components/ui/Box";

interface InputRootProps {
  children: React.ReactNode;
  error?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const InputContainer = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) => {
  const { focused, error, disabled } = useInputContext();
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: theme.colors.neutral[300],
      borderRadius: theme.borderRadius.xs,
      minHeight: 52,
    },
    error: {
      borderColor: theme.colors.destructive[500],
      backgroundColor: theme.colors.destructive[50],
    },
    disabled: {
      borderColor: theme.colors.neutral[200],
      backgroundColor: theme.colors.neutral[100],
    },
    focused: {
      borderColor: theme.colors.primary[500],
    },
  });

  return (
    <Box
      direction="row"
      style={[
        styles.container,
        error && styles.error,
        disabled && styles.disabled,
        focused && styles.focused,
        style,
      ]}
    >
      {children}
    </Box>
  );
};

export const InputRoot = ({
  children,
  error,
  disabled,
  style,
}: InputRootProps) => (
  <InputProvider error={error} disabled={disabled}>
    <InputContainer style={style}>{children}</InputContainer>
  </InputProvider>
);
