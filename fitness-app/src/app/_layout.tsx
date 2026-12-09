import { Stack } from "expo-router";
import { WorkoutProvider } from "../context/WorkoutContext";

export default function RootLayout() {
  return (
    <WorkoutProvider>
      <Stack>
        <Stack.Screen name = "(tabs)" options = {{headerShown: false}}/>
        <Stack.Screen name = "meal/[id]/index" options = {{title: "Food Details"}}/>
      </Stack>
    </WorkoutProvider>
  );
}