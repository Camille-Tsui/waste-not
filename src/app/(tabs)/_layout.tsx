import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme, useHeaderOptions, fonts } from "../../theme";

export default function TabsLayout() {
  const { colors } = useTheme();
  const header = useHeaderOptions();

  return (
    <Tabs
      screenOptions={{
        ...header,
        tabBarStyle: { backgroundColor: colors.foreground },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.buttons,
        tabBarLabelStyle: { fontFamily: fonts.body },
      }}
    >
      <Tabs.Screen
        name="scanner"
        options={{
          title: "Receipt Scanner",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="camera-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="pantry"
        options={{
          title: "Pantry",
          headerShown: false, // the nested Stack draws its own header
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="basket-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
