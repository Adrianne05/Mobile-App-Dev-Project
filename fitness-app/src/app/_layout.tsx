import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthProvider";
import { WorkoutProvider } from "../context/WorkoutContext";
import {SavedProvider} from "@/context/SavedContext";

function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <Stack>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="add-workout" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <WorkoutProvider>
      <SavedProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </SavedProvider>
    </WorkoutProvider>
  );
}
