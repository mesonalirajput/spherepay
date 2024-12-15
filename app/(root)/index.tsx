import { StyleSheet } from "react-native";
import { Box } from "@/components/ui/Box";
import { Text } from "@/components/ui/Text";

export default function Index() {
  return (
    <Box justify="center" align="center" style={styles.container}>
      {/* TODO: show loading state */}
      <Text variant="md">Loading...</Text>
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
