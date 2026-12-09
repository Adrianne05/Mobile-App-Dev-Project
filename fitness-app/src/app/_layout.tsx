import { Stack } from "expo-router";
import { WorkoutProvider } from "../context/WorkoutContext";


function RootNavigator () {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

return (
  //Protected screens
  <Stack> 
    <Stack.Protected guard={!!session}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
      <Stack.Screen name="add-workout" options={{ headerShown: false}} />
    </Stack.Protected>
    
    <Stack.Protected guard={!session}>
      <Stack.Screen name="log-in" options={{ title: 'Log In' }} />
      <Stack.Screen name= "sign-up" options ={{ title: 'Sing Up'}} />
    </Stack.Protected>
  </Stack>
)
};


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