import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthProvider";
import { WorkoutProvider } from "../context/WorkoutContext";
import { OnboardingProvider } from "@/context/OnboardingContext";
export default function RootLayout() {
  return (
    <OnboardingProvider>
    <WorkoutProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </WorkoutProvider>
    </OnboardingProvider>
  );
}

