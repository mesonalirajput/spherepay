import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeProvider";
import { useSession } from "@/providers/SessionProvider";
import { Box } from "@/components/ui/Box";

export default function Login() {
  const { theme } = useTheme();
  const { signIn } = useSession();
  const [token, setToken] = useState("");

  const handleSubmit = () => {
    if (token) {
      signIn(token);
    }
  };

  console.log(theme.colors.background);

  return (
    <Box direction="column" justify="center" style={[styles.container]}>
      <Input label="API Token">
        <Input.Field
          placeholder="Enter your API token"
          value={token}
          onChangeText={setToken}
        />
      </Input>
      <Button
        onPress={handleSubmit}
        style={{
          marginTop: theme.spacing.md,
        }}
      >
        <Button.Text>Submit</Button.Text>
      </Button>
    </Box>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
});
