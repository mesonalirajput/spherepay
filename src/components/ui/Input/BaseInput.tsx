import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { colors } from "@/theme/colors";

export interface BaseInputProps extends TextInputProps {
  error?: boolean;
}

export const BaseInput = ({ error, style, ...props }: BaseInputProps) => {
  return (
    <View style={[styles.container, error && styles.error]}>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={colors.neutral[400]}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
    borderRadius: 8,
    overflow: "hidden",
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.neutral[900],
  },
  error: {
    borderColor: colors.error,
  },
});
