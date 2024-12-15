import { Text, TextStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useButtonContext } from "./ButtonContext";
import { getContrastColor } from "@/utils/color";

interface ButtonTextProps {
  children: React.ReactNode;
  style?: TextStyle;
}

export const ButtonText = ({ children, style }: ButtonTextProps) => {
  const { theme, mode } = useTheme();
  const { variant, color = "primary", disabled } = useButtonContext();

  const getTextColor = () => {
    if (disabled) {
      switch (variant) {
        case "filled":
          return mode === "dark"
            ? theme.colors.neutral[600]
            : theme.colors.neutral[300];
        case "outlined":
        case "ghost":
          return mode === "dark"
            ? theme.colors.neutral[600]
            : theme.colors.neutral[500];
        default:
          return mode === "dark"
            ? theme.colors.neutral[300]
            : theme.colors.neutral[500];
      }
    }

    const colorObj = theme.colors[color];

    switch (variant) {
      case "filled":
        return getContrastColor(colorObj[500]);
      case "outlined":
      case "ghost":
        return colorObj[500];
      default:
        return getContrastColor(colorObj[500]);
    }
  };

  return (
    <Text
      style={[
        {
          fontSize: 16,
          fontWeight: "600",
          color: getTextColor(),
          marginLeft: 8,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};
