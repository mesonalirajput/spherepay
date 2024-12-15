import { StyleSheet, Text, View } from "react-native";
import { InputRoot } from "./InputRoot";
import { InputField } from "./InputField";
import { InputIcon } from "./InputIcon";
import { useTheme } from "@/theme/ThemeProvider";

interface InputProps {
  label?: string;
  errorMessage?: string;
  disabled?: boolean;
  children: React.ReactNode;
}

const Input = ({ label, errorMessage, disabled, children }: InputProps) => {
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
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <InputRoot error={!!errorMessage} disabled={disabled}>
        {children}
      </InputRoot>
      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
};

Input.Field = InputField;
Input.Icon = InputIcon;

export { Input };
