import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useInputContext } from "./InputContext";

interface InputButtonProps {
  label: string;
  onPress: () => void;
}

export const InputButton = ({ label, onPress }: InputButtonProps) => {
  const { theme } = useTheme();
  const { error, disabled } = useInputContext();

  const getTextColor = () => {
    if (disabled) return theme.colors.neutral[300];
    if (error) return theme.colors.destructive[500];
    return theme.colors.primary[500];
  };

  const getBorderColor = () => {
    if (disabled) return theme.colors.neutral[200];
    if (error) return theme.colors.destructive[500];
    return theme.colors.neutral[200];
  };

  const styles = StyleSheet.create({
    container: {
      height: 44,
      paddingHorizontal: theme.spacing.md,
      justifyContent: "center",
      alignItems: "center",
      borderLeftWidth: 1,
      borderLeftColor: getBorderColor(),
      margin: theme.spacing.xs,
      borderRadius: theme.borderRadius.xs,
    },
    text: {
      color: getTextColor(),
      fontSize: theme.typography.sizes.sm,
      fontWeight: theme.typography.weights.medium,
      includeFontPadding: false,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};
