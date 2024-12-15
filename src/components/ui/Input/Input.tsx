import { StyleSheet, Text, View, ViewStyle, TextStyle } from "react-native";
import { InputRoot } from "./InputRoot";
import { InputField } from "./InputField";
import { InputIcon } from "./InputIcon";
import { useTheme } from "@/theme/ThemeProvider";

interface InputProps {
  label?: string;
  errorMessage?: string;
  disabled?: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
}

const Input = ({
  label,
  errorMessage,
  disabled,
  children,
  style,
  labelStyle,
  errorStyle,
}: InputProps) => {
  const { theme } = useTheme();

  const getLabelColor = () => {
    if (disabled) return theme.colors.neutral[400];
    if (errorMessage) return theme.colors.destructive[500];
    return theme.colors.neutral[700];
  };

  const styles = StyleSheet.create({
    wrapper: {
      gap: theme.spacing.xs,
    },
    label: {
      fontSize: theme.typography.sizes.sm,
      fontWeight: theme.typography.weights.medium,
      color: getLabelColor(),
      marginBottom: theme.spacing.xs,
    },
    errorText: {
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.destructive[500],
      marginTop: theme.spacing.xs,
    },
  });

  return (
    <View style={[styles.wrapper, style]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
      <InputRoot error={!!errorMessage} disabled={disabled}>
        {children}
      </InputRoot>
      {errorMessage && (
        <Text style={[styles.errorText, errorStyle]}>{errorMessage}</Text>
      )}
    </View>
  );
};

Input.Field = InputField;
Input.Icon = InputIcon;

export { Input };
