import { View, StyleSheet, Pressable } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { Text } from "@/components/ui/Text";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const TAB_PATHS = {
  payments: {
    name: "Payments",
    icon: {
      active: "receipt",
      inactive: "receipt-outline",
    },
  },
  accounts: {
    name: "Accounts",
    icon: {
      active: "storefront",
      inactive: "storefront-outline",
    },
  },
  create: {
    name: "Create",
    icon: {
      active: "add-circle",
      inactive: "add-circle-outline",
    },
  },
  wallet: {
    name: "Wallet",
    icon: {
      active: "wallet",
      inactive: "wallet-outline",
    },
  },
  settings: {
    name: "Settings",
    icon: {
      active: "settings",
      inactive: "settings-outline",
    },
  },
} as const;

export function BottomTabs({
  state,
  descriptors,
  navigation,
  insets,
}: BottomTabBarProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: theme.colors.background,
      borderTopWidth: 1,
      borderTopColor: theme.colors.neutral[200],
      paddingBottom: insets.bottom,
      paddingTop: theme.spacing.md,
      height: 80,
    },
    tab: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    createButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      marginTop: theme.spacing.xs,
    },
  });

  const handlePress = (routeName: string) => {
    if (routeName === "create") {
      // Handle create action
      console.log("Create pressed");
      return;
    }
    navigation.navigate(routeName);
  };

  return (
    <View style={styles.container}>
      {Object.entries(TAB_PATHS).map(([path, config]) => {
        const isFocused = state.routes[state.index].name === path;
        const isCreate = path === "create";

        return (
          <View key={path} style={isCreate ? styles.createButton : styles.tab}>
            {isCreate ? (
              <Button
                variant="filled"
                color="primary"
                feedback="scale"
                onPress={() => handlePress(path)}
                style={{
                  width: 48,
                  height: 40,
                  paddingHorizontal: 0,
                  paddingVertical: 0,
                }}
              >
                <Ionicons
                  name="add"
                  size={24}
                  color={theme.colors.background}
                />
              </Button>
            ) : (
              <Pressable style={styles.tab} onPress={() => handlePress(path)}>
                <Ionicons
                  name={isFocused ? config.icon.active : config.icon.inactive}
                  size={24}
                  color={
                    isFocused
                      ? theme.colors.primary[500]
                      : theme.colors.neutral[400]
                  }
                />
                <Text
                  variant="xs"
                  weight={isFocused ? "semibold" : "regular"}
                  color={
                    isFocused
                      ? theme.colors.primary[500]
                      : theme.colors.neutral[400]
                  }
                  style={styles.label}
                >
                  {config.name}
                </Text>
              </Pressable>
            )}
          </View>
        );
      })}
    </View>
  );
}
