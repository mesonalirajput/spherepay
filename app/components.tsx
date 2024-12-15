import { ScrollView, StyleSheet, Text, View, Switch } from "react-native";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeProvider";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function ComponentsPreview() {
  const { theme, mode, toggleTheme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.neutral[200],
    },
    content: {
      padding: theme.spacing.md,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.neutral[900],
      marginBottom: theme.spacing.md,
    },
    componentWrapper: {
      marginBottom: theme.spacing.lg,
    },
    componentTitle: {
      fontSize: theme.typography.sizes.md,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.neutral[700],
      marginBottom: theme.spacing.sm,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Components</Text>
        <Switch value={mode === "dark"} onValueChange={toggleTheme} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Button Variants</Text>
            <View style={{ gap: theme.spacing.sm }}>
              <Button
                variant="filled"
                feedback="scale"
                onPress={() => console.log("filled")}
              >
                <Ionicons
                  name="mail"
                  size={20}
                  color={theme.colors.neutral[50]}
                />
                <Button.Text>Filled Button</Button.Text>
              </Button>

              <Button
                variant="outlined"
                feedback="opacity"
                onPress={() => console.log("outlined")}
              >
                <Button.Text>Outlined Button</Button.Text>
              </Button>

              <Button variant="ghost" onPress={() => console.log("ghost")}>
                <Ionicons
                  name="trash"
                  size={20}
                  color={theme.colors.primary[500]}
                />
                <Button.Text>Ghost Button</Button.Text>
              </Button>
            </View>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Button Colors</Text>
            <View style={{ gap: theme.spacing.sm }}>
              <Button color="success" onPress={() => console.log("success")}>
                <Button.Text>Success Button</Button.Text>
              </Button>

              <Button color="destructive" onPress={() => console.log("error")}>
                <Button.Text>Error Button</Button.Text>
              </Button>

              <Button color="warning" onPress={() => console.log("warning")}>
                <Button.Text>Warning Button</Button.Text>
              </Button>
            </View>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Button Sizes</Text>
            <View style={{ gap: theme.spacing.sm }}>
              <Button size="sm" onPress={() => console.log("small")}>
                <Button.Text>Small Button</Button.Text>
              </Button>

              <Button size="md" onPress={() => console.log("medium")}>
                <Button.Text>Medium Button</Button.Text>
              </Button>

              <Button size="lg" onPress={() => console.log("large")}>
                <Button.Text>Large Button</Button.Text>
              </Button>
            </View>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Disabled State</Text>
            <Button disabled onPress={() => console.log("disabled")}>
              <Ionicons
                name="lock-closed"
                size={20}
                color={theme.colors.neutral[600]}
              />
              <Button.Text>Disabled Button</Button.Text>
            </Button>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inputs</Text>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Input with Icons</Text>
            <Input label="Password">
              <Input.Icon name="lock-closed" />
              <Input.Field placeholder="Enter password" secureTextEntry />
              <Input.Icon
                name="eye"
                onPress={() => console.log("toggle password")}
              />
            </Input>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Input with Button</Text>
            <Input>
              <Input.Field placeholder="Enter verification code" />
              <View
                style={{
                  borderLeftWidth: 1,
                  borderLeftColor: theme.colors.neutral[200],
                  paddingHorizontal: theme.spacing.xs,
                }}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  onPress={() => console.log("send code")}
                >
                  <Button.Text>Send Code</Button.Text>
                </Button>
              </View>
            </Input>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Input with Error</Text>
            <Input label="Email" errorMessage="Please enter a valid email">
              <Input.Icon name="mail" />
              <Input.Field
                placeholder="Enter your email"
                keyboardType="email-address"
              />
            </Input>
          </View>

          <View style={styles.componentWrapper}>
            <Text style={styles.componentTitle}>Disabled Input</Text>
            <Input label="Username" disabled>
              <Input.Icon name="person" />
              <Input.Field placeholder="Enter username" value="johndoe" />
            </Input>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
