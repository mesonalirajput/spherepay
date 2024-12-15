import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useInputContext } from "./InputContext";
import { Box } from "@/components/ui/Box";

interface InputFieldProps extends TextInputProps {
  containerStyle?: ViewStyle;
}

export const InputField = ({
  style,
  containerStyle,
  onFocus,
  onBlur,
  ...props
}: InputFieldProps) => {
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
    container: {
      flex: 1,
    },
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
    <Box style={[styles.container, containerStyle]} transparent>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={getPlaceholderColor()}
        editable={!disabled}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
    </Box>
  );
};
