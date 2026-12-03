import { View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme, radius } from "../../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

// Icon-only tab (Figma). The active tab sits on the "selected" pill.
function TabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: 64,
        height: 40,
        borderRadius: radius.full,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: focused ? colors.selected : "transparent",
      }}
    >
      <Ionicons name={name} size={32} color={focused ? colors.onSelected : colors.text} />
    </View>
  );
}

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false, // every screen draws its own logo + title
        tabBarShowLabel: false,
        tabBarStyle: { backgroundColor: colors.foreground, borderTopWidth: 0 },
      }}
    >
      <Tabs.Screen
        name="scanner"
        options={{
          title: "Receipt Scanner",
          tabBarAccessibilityLabel: "Receipt Scanner",
          tabBarIcon: ({ focused }) => <TabIcon name="scan" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="pantry"
        options={{
          title: "Pantry",
          tabBarAccessibilityLabel: "Pantry",
          tabBarIcon: ({ focused }) => <TabIcon name="list" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarAccessibilityLabel: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon name="person-circle" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
