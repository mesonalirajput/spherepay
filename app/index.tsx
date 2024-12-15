import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme/colors";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SpherePay</Text>
      <Link href="/components" style={styles.link}>
        <Text style={styles.linkText}>View Components</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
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
