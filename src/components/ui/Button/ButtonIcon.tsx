import { StyleSheet, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";

interface ButtonIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const ButtonIcon = ({
  name,
  size = 18,
  color: propColor,
  style,
}: ButtonIconProps) => {
  const { theme, mode } = useTheme();
  const color =
    propColor ??
    (mode === "dark" ? theme.colors.neutral[900] : theme.colors.neutral[50]);

  return (
    <View style={[styles.container, style]}>
      <Ionicons name={name} size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
