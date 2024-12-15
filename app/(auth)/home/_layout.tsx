import { BottomTabs } from "@/components/navigation/BottomTabs";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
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
  );
}
