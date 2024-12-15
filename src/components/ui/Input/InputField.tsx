import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useInputContext } from "./InputContext";

export const InputField = ({
  style,
  onFocus,
  onBlur,
  ...props
}: TextInputProps) => {
  const { theme } = useTheme();
  const { error, disabled, setFocused } = useInputContext();

  const getTextColor = () => {
    if (disabled) return theme.colors.neutral[400];
    if (error) return theme.colors.destructive[500];
    return theme.colors.neutral[900];
  };

  const getPlaceholderColor = () => {
    if (disabled) return theme.colors.neutral[300];
    return theme.colors.neutral[400];
  };

  const styles = StyleSheet.create({
    input: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      height: 48,
      fontSize: theme.typography.sizes.md,
      color: getTextColor(),
      padding: 0,
      textAlignVertical: "center",
      // @ts-ignore
      outlineStyle: "none",
      includeFontPadding: false,
    },
  });

  const handleFocus = (e: any) => {
    setFocused?.(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setFocused?.(false);
    onBlur?.(e);
  };

  return (
    <TextInput
      style={[styles.input, style]}
      placeholderTextColor={getPlaceholderColor()}
      editable={!disabled}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...props}
    />
  );
};
