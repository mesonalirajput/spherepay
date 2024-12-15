import { StyleSheet } from "react-native";
import { BaseInput, BaseInputProps } from "./BaseInput";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { Box } from "@/components/ui/Box";

export const SearchInput = (props: BaseInputProps) => {
  return (
    <Box direction="row" align="center" style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color={colors.neutral[400]}
        style={styles.icon}
      />
      <BaseInput style={styles.input} placeholder="Search..." {...props} />
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    position: "absolute",
    left: 16,
    zIndex: 1,
  },
  input: {
    flex: 1,
    paddingLeft: 44,
  },
});
