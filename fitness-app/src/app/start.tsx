import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const start = () => {
  return (
    <SafeAreaView style={styles.container}>

        <View style={styles.centerContainer}>
          <Text style={styles.title}>Fit Quest</Text>
        </View>

        <View style={styles.bottomContainer}>
          <Pressable onPress={() => router.navigate("/login")} style={[styles.button, {backgroundColor: "#FFF6E7"} ]}>
            <Text>Get Started</Text>
          </Pressable>
          <Pressable onPress={() => router.navigate("/onboarding/1")} style={[styles.button, {backgroundColor:"#E2F1FF"}]}>
            <Text>Sign In</Text>
          </Pressable>
        </View>
    </SafeAreaView>
  )
}

export default start;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer :{ 
    flex: 2,
    justifyContent:"center",
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20, 
    gap: 12, 
  },
  title: {
    fontSize:50,
    textAlign: "center",
    fontWeight: "semibold",
  },
  button: {
    borderRadius: 10,
    borderColor: "#000000",
    borderWidth: 1,
    width: '100%',
    paddingVertical: 10,
    fontWeight:"semibold",
    alignItems:"center",
  }
});