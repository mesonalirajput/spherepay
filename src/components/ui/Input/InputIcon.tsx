import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";
import { useInputContext } from "./InputContext";

interface InputIconProps {
  name: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  size?: number;
}

export const InputIcon = ({ name, onPress, size = 20 }: InputIconProps) => {
  const { theme } = useTheme();
  const { error, disabled } = useInputContext();

  const getIconColor = () => {
    if (disabled) return theme.colors.neutral[300];
    if (error) return theme.colors.destructive[500];
    return theme.colors.neutral[400];
  };

  const styles = StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacing.md,
      justifyContent: "center",
      alignItems: "center",
    },
  });

  const IconWrapper = onPress ? TouchableOpacity : View;

  return (
    <IconWrapper
      style={styles.container}
      onPress={onPress}
      disabled={disabled || !onPress}
    >
      <Ionicons name={name} size={size} color={getIconColor()} />
    </IconWrapper>
  );
};
