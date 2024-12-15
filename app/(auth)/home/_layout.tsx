import { BottomTabs } from "@/components/navigation/BottomTabs";
import { Box } from "@/components/ui/Box";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Box flex={1} style={{ paddingTop: insets.top }} filled>
      <Tabs
        //   initialRouteName="payments"
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <BottomTabs {...props} />}
      >
        <Tabs.Screen name="payments" />

        <Tabs.Screen name="accounts" />

        <Tabs.Screen name="wallet" />

        <Tabs.Screen name="settings" />
      </Tabs>
    </Box>
  );
}
