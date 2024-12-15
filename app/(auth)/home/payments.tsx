import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import { Text } from "@/components/ui/Text";
import { colors } from "@/theme/colors";
import { Box } from "@/components/ui/Box";
import { useTheme } from "@/theme/ThemeProvider";

export default function Index() {
  const { theme } = useTheme();

  return (
    <Box
      justify="center"
      align="center"
      padding="md"
      flex={1}
      style={styles.container}
      filled
    >
      <Text variant="xl" weight="bold" style={styles.title}>
        SpherePay
      </Text>
      <Link href="/components" style={styles.link}>
        <Text variant="md" weight="semibold" color={theme.colors.neutral[50]}>
          View Components
        </Text>
      </Link>
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  link: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  linkText: {
    color: colors.neutral[50],
    fontSize: 16,
    fontWeight: "600",
  },
});
