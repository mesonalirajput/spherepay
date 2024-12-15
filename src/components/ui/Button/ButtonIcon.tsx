import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";

interface ButtonIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
}

export const ButtonIcon = ({
  name,
  size = 18,
  color: propColor,
}: ButtonIconProps) => {
  const { theme, mode } = useTheme();
  const color =
    propColor ??
    (mode === "dark" ? theme.colors.neutral[900] : theme.colors.neutral[50]);

  return (
    <View style={styles.container}>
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
