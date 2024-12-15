import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Theme } from "@/theme/types";

interface BoxProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  flex?: number;
  gap?: keyof Theme["spacing"];
  padding?: keyof Theme["spacing"];
  margin?: keyof Theme["spacing"];
  direction?: "row" | "column";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  transparent?: boolean;
  backgroundColor?: string;
}

export const Box = ({
  children,
  style,
  flex,
  gap,
  padding,
  margin,
  transparent,
  backgroundColor,
  direction = "row",
  align = "stretch",
  justify = "start",
}: BoxProps) => {
  const { theme } = useTheme();

  const getAlignment = () => {
    switch (align) {
      case "start":
        return "flex-start";
      case "end":
        return "flex-end";
      case "stretch":
        return "stretch";
      default:
        return "center";
    }
  };

  const getJustification = () => {
    switch (justify) {
      case "start":
        return "flex-start";
      case "end":
        return "flex-end";
      case "between":
        return "space-between";
      case "around":
        return "space-around";
      case "evenly":
        return "space-evenly";
      default:
        return "flex-start";
    }
  };

  const styles = StyleSheet.create({
    box: {
      flexDirection: direction,
      flex: flex,
      alignItems: getAlignment(),
      justifyContent: getJustification(),
      gap: gap ? theme.spacing[gap] : undefined,
      padding: padding ? theme.spacing[padding] : undefined,
      margin: margin ? theme.spacing[margin] : undefined,
      backgroundColor: backgroundColor
        ? backgroundColor
        : transparent
        ? "transparent"
        : theme.colors.background,
    },
  });

  return <View style={[styles.box, style]}>{children}</View>;
};
