import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#235A9F",
        tabBarInactiveTintColor: "#222222",
        tabBarStyle: {
          backgroundColor: "#FFF5E4",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={focused ? "#235A9F" : "#222222"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="plan"
        options={{
          title: "Plan",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="calendar-outline"
              size={size}
              color={focused ? "#235A9F" : "#222222"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="exercises"
        options={{
          title: "Exercises",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="barbell-outline"
              size={size}
              color={focused ? "#235A9F" : "#222222"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="stats-chart-outline"
              size={size}
              color={focused ? "#235A9F" : "#222222"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="diet"
        options={{
          title: "Diet",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="restaurant-outline"
              size={size}
              color={focused ? "#235A9F" : "#222222"}
            />
          ),
        }}
      />
    </Tabs>
  );
}