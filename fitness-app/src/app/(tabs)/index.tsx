import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.logo}>FitQuest</Text>

        <View style={styles.profile}>
          <Ionicons name="person-outline" size={24} color="#2455DE" />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.welcome}>Welcome Back!</Text>
        <Text style={styles.subtitle}>
          Ready to crush your fitness goals?
        </Text>

        <View style={styles.workoutCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.sectionTitle}>Today's Workout</Text>
            <Text style={styles.smallText}>5:00 PM</Text>
          </View>

          <View style={styles.workoutRow}>
            <View style={styles.workoutIcon}>
              <Ionicons name="barbell-outline" size={38} color="#2455DE" />
            </View>

            <View style={styles.workoutInfo}>
              <Text style={styles.workoutTitle}>Upper Body</Text>
              <Text style={styles.smallText}>Strength training</Text>
              <Text style={styles.smallText}>4 exercises · 45 min</Text>
            </View>
          </View>

          <Pressable
            style={styles.startButton}
            onPress={() => router.push("/plan")}
          >
            <Ionicons name="play-outline" size={20} color="white" />
            <Text style={styles.buttonText}>Start Workout</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Your Progress</Text>

        <View style={styles.progressRow}>
          <View style={styles.progressCard}>
            <View style={styles.smallIcon}>
              <Ionicons name="calendar-outline" size={22} color="#2455DE" />
            </View>

            <Text style={styles.progressNumber}>3</Text>
            <Text style={styles.smallText}>Workouts this week</Text>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.smallIcon}>
              <Ionicons name="time-outline" size={22} color="#2455DE" />
            </View>

            <Text style={styles.progressNumber}>135</Text>
            <Text style={styles.smallText}>Minutes exercised</Text>
          </View>
        </View>

        <View style={styles.cardHeader}>
          <Text style={styles.sectionTitle}>Upcoming Workout</Text>

          <Pressable onPress={() => router.push("/plan")}>
            <Text style={styles.link}>View Plan</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.upcomingCard}
          onPress={() => router.push("/plan")}
        >
          <View style={styles.smallIcon}>
            <Ionicons name="bicycle-outline" size={26} color="#2455DE" />
          </View>

          <View style={styles.workoutInfo}>
            <Text style={styles.workoutTitle}>Cardio</Text>
            <Text style={styles.smallText}>Thursday · 5:00 PM</Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color="#2455DE" />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  header: {
    backgroundColor: "#FFF5E4",
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#2455DE",
  },

  profile: {
    backgroundColor: "#DCEBFF",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    padding: 18,
    paddingBottom: 30,
  },

  welcome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#737780",
    marginTop: 6,
    marginBottom: 24,
  },

  workoutCard: {
    backgroundColor: "#FFF5E4",
    padding: 18,
    borderRadius: 18,
    marginBottom: 24,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
    flexShrink: 1,
  },

  workoutRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    gap: 15,
  },

  workoutIcon: {
    backgroundColor: "#DCEBFF",
    width: 76,
    height: 76,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  workoutInfo: {
    flex: 1,
    gap: 5,
  },

  workoutTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },

  smallText: {
    fontSize: 13,
    color: "#737780",
  },

  startButton: {
    backgroundColor: "#2455DE",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  buttonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },

  progressRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 14,
    marginBottom: 26,
  },

  progressCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  smallIcon: {
    backgroundColor: "#DCEBFF",
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  progressNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 12,
    marginBottom: 5,
  },

  link: {
    color: "#2455DE",
    fontSize: 13,
    fontWeight: "600",
  },

  upcomingCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});