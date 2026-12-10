import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();
  
  return (
  <SafeAreaView style={styles.safeArea}>
    <View style={styles.centerContent}>
      <Text style={styles.logoText}>FitQuest</Text>
      </View>
      
      <View style={styles.bottomButtons}>
        <Pressable
        style={({ pressed }) => [styles.button, styles.getStartedButton, pressed && styles.pressed,]}
        onPress={() => router.push("/question/0")}
        >
        <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
        
        <Pressable
        style={({ pressed }) => [ styles.button, styles.signInButton, pressed && styles.pressed,]}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 38,
    fontWeight: "500",
    color: "#111111",
    letterSpacing: 0.5,
  },
  bottomButtons: {
    paddingBottom: 24,
    gap: 14,
  },
  button: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#111111",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  getStartedButton: {
    backgroundColor: "#FDF5E6", 
  },
  signInButton: {
    backgroundColor: "#E3F0FC", 
  },
  pressed: {
    opacity: 0.75,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111111",
  },
});
