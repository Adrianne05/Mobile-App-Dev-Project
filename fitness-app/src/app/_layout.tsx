import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthProvider";
import { WorkoutProvider } from "../context/WorkoutContext";

export default function RootLayout() {
  return (
    <WorkoutProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </WorkoutProvider>
  );
}

