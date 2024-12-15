import { StyleSheet, View } from "react-native";
import { BaseInput, BaseInputProps } from "./BaseInput";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";

export const SearchInput = (props: BaseInputProps) => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color={colors.neutral[400]}
        style={styles.icon}
      />
      <BaseInput style={styles.input} placeholder="Search..." {...props} />
    </View>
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
