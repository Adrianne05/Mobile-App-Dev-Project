import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useWorkouts } from "../../context/WorkoutContext";

export default function Home() {
  const router = useRouter();
  const { workouts, completedWorkouts, isWorkoutCompleted } = useWorkouts();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();
  const todayIndex = today.getDay();
  const todayName = days[todayIndex];

  const todaysWorkout = workouts.find(
    (workout) => workout.day === todayName &&
      !isWorkoutCompleted(workout.id)
  ) ?? workouts.find(
    (workout) => workout.day === todayName
  );

  const upcomingWorkout = [...workouts]
    .filter((workout) => workout.day !== todayName)
    .sort((a, b) => {
      const distanceA = (days.indexOf(a.day) - todayIndex + 7) % 7;
      const distanceB = (days.indexOf(b.day) - todayIndex + 7) % 7;
      return distanceA - distanceB;
    })[0];

  const monday = new Date(today);
  monday.setDate(today.getDate() - ((todayIndex + 6) % 7));

  function formatDate(date: Date) {
    return `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;
  }

  const weeklyWorkouts = completedWorkouts.filter(
    (workout) =>
      workout.date >= formatDate(monday) &&
      workout.date <= formatDate(today)
  );

  const totalMinutes = weeklyWorkouts.reduce(
    (total, workout) => total + workout.minutes,
    0
  );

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
            <Text style={styles.smallText}>{todaysWorkout?.time ?? ""}</Text>
          </View>

          <View style={styles.workoutRow}>
            <View style={styles.workoutIcon}>
              <Ionicons name={todaysWorkout?.icon ?? "barbell-outline"} size={38} color="#2455DE" />
            </View>

            <View style={styles.workoutInfo}>
              <Text style={styles.workoutTitle}>{todaysWorkout?.name ?? "No workout scheduled"}</Text>
              <Text style={styles.smallText}>{todaysWorkout ? (isWorkoutCompleted(todaysWorkout.id) ? "Completed" : "Scheduled workout") : "Enjoy your rest day!"}</Text>
              <Text style={styles.smallText}>{todaysWorkout ? `${todaysWorkout.exercises} exercises - ${todaysWorkout.duration}` : ""}</Text>
            </View>
          </View>

          <Pressable
            style={styles.startButton}
            onPress={() => router.push("/plan")}
          >
            <Ionicons name="play-outline" size={20} color="white" />
            <Text style={styles.buttonText}>{todaysWorkout && !isWorkoutCompleted(todaysWorkout.id) ? "Start Workout" : "View Plan"}</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Your Progress</Text>

        <View style={styles.progressRow}>
          <View style={styles.progressCard}>
            <View style={styles.smallIcon}>
              <Ionicons name="calendar-outline" size={22} color="#2455DE" />
            </View>

            <Text style={styles.progressNumber}>{weeklyWorkouts.length}</Text>
            <Text style={styles.smallText}>Workouts this week</Text>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.smallIcon}>
              <Ionicons name="time-outline" size={22} color="#2455DE" />
            </View>

            <Text style={styles.progressNumber}>{totalMinutes}</Text>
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
            <Ionicons name={upcomingWorkout?.icon ?? "calendar-outline"} size={26} color="#2455DE" />
          </View>

          <View style={styles.workoutInfo}>
            <Text style={styles.workoutTitle}>{upcomingWorkout?.name ?? "No upcoming workout"}</Text>
            <Text style={styles.smallText}>{upcomingWorkout ? `${upcomingWorkout.day} - ${upcomingWorkout.time}` : "Add a workout to your plan"}</Text>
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
