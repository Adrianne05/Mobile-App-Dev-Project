
import { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useWorkouts } from "../../context/WorkoutContext";
import { getGroqChatCompletion } from "@/lib/groq";
import { useOnboarding } from "@/context/OnboardingContext";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Plan() {
  const router = useRouter();

  const {
    workouts,
    removeExerciseFromWorkout,
    deleteWorkout,
    completeWorkout,
    undoWorkoutCompletion,
    isWorkoutCompleted,
    addWorkout,
  } = useWorkouts();

  const [selectedDay, setSelectedDay] = useState("All");
  const [reminders, setReminders] = useState(false);
  const [expandedWorkout, setExpandedWorkout] = useState<number | null>(null);

  const { answers } = useOnboarding();

  const filteredWorkouts =
    selectedDay === "All"
      ? workouts
      : workouts.filter((workout) => workout.day === selectedDay);

  function handleRemoveExercise(
    workoutId: number,
    exerciseId: number,
    exerciseName: string
  ) {
    Alert.alert(
      "Remove Exercise",
      `Are you sure you want to remove ${exerciseName} from this workout?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          style: "destructive",
          onPress: () =>
            removeExerciseFromWorkout(workoutId, exerciseId),
        },
      ]
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right"]}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>FitQuest</Text>

        <View style={styles.headerIcon}>
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#2455DE"
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Workout Plan</Text>

        <Text style={styles.subtitle}>
          Plan your workouts and stay consistent.
        </Text>

        <View style={styles.calendarCard}>
          <Text style={styles.sectionTitle}>Weekly Schedule</Text>

          <View style={styles.calendar}>
            {days.map((day) => (
              <Pressable
                key={day}
                style={[
                  styles.day,
                  selectedDay === day && styles.selectedDay,
                ]}
                onPress={() => setSelectedDay(day)}
              >
                <Text
                  style={[
                    styles.dayText,
                    selectedDay === day && styles.selectedDayText,
                  ]}
                >
                  {day}
                </Text>

                <View
                  style={[
                    styles.dot,
                    workouts.some((workout) => workout.day === day)
                      ? styles.workoutDot
                      : styles.emptyDot,
                  ]}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Scheduled Workouts
          </Text>

          <Pressable onPress={() => setSelectedDay("All")}>
            <Text style={styles.link}>View All</Text>
          </Pressable>
        </View>

        {filteredWorkouts.length === 0 && (
          <View style={styles.emptyCard}>
            <Ionicons
              name="calendar-outline"
              size={32}
              color="#737780"
            />

            <Text style={styles.subtitle}>
              No workouts scheduled for this day.
            </Text>
          </View>
        )}

        {filteredWorkouts.map((workout) => (
          <View key={workout.id} style={styles.workoutCard}>
            <Pressable
              style={styles.workoutRow}
              onPress={() =>
                setExpandedWorkout(
                  expandedWorkout === workout.id
                    ? null
                    : workout.id
                )
              }
            >
              <View style={styles.workoutIcon}>
                <Ionicons
                  name={workout.icon}
                  size={30}
                  color="#2455DE"
                />
              </View>

              <View style={styles.workoutInfo}>
                <Text style={styles.smallText}>
                  {workout.day} · {workout.time}
                </Text>

                <Text style={styles.workoutTitle}>
                  {workout.name}
                </Text>

                <Text style={styles.smallText}>
                  {workout.exercises}{" "}
                  {workout.exercises === 1
                    ? "exercise"
                    : "exercises"}{" "}
                  · {workout.duration}
                </Text>
              </View>

              <Ionicons
                name={
                  expandedWorkout === workout.id
                    ? "chevron-down"
                    : "chevron-forward"
                }
                size={22}
                color="#2455DE"
              />
            </Pressable>

            {expandedWorkout === workout.id && (
              <View style={styles.exerciseSection}>
                <Text style={styles.exerciseSectionTitle}>
                  Workout Exercises
                </Text>

                {(workout.exerciseList ?? []).length === 0 && (
                  <View style={styles.emptyExercise}>
                    <Ionicons
                      name="barbell-outline"
                      size={30}
                      color="#737780"
                    />

                    <Text style={styles.emptyExerciseText}>
                      No exercises added yet.
                    </Text>

                    <Text style={styles.smallText}>
                      Browse the library to add exercises.
                    </Text>
                  </View>
                )}

                {(workout.exerciseList ?? []).map((exercise) => (
                  <View
                    key={exercise.id}
                    style={styles.exerciseItem}
                  >
                    <View style={styles.exerciseIcon}>
                      <Ionicons
                        name="barbell-outline"
                        size={22}
                        color="#2455DE"
                      />
                    </View>

                    <View style={styles.workoutInfo}>
                      <Text style={styles.exerciseName}>
                        {exercise.name}
                      </Text>

                      <Text style={styles.smallText}>
                        {exercise.category} · {exercise.equipment}
                      </Text>
                    </View>

                    <Pressable
                      style={styles.removeButton}
                      accessibilityLabel={`Remove ${exercise.name}`}
                      onPress={() =>
                        handleRemoveExercise(
                          workout.id,
                          exercise.id,
                          exercise.name
                        )
                      }
                    >
                      <Ionicons
                        name="trash-outline"
                        size={20}
                        color="#DC2626"
                      />
                    </Pressable>
                  </View>
                ))}

                <Pressable
                  style={styles.addExerciseButton}
                  onPress={() =>
                    router.push("/exercise/searchExercise")
                  }
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={22}
                    color="#2455DE"
                  />

                  <Text style={styles.addExerciseText}>
                    Browse Exercises
                  </Text>
                </Pressable>
                <Pressable
                  style={{
                    backgroundColor: isWorkoutCompleted(workout.id)
                      ? "#DCFCE7"
                      : "#2455DE",
                    padding: 12,
                    borderRadius: 10,
                    marginTop: 10,
                    alignItems: "center",
                  }}
                  onPress={() => {
                    if (isWorkoutCompleted(workout.id)) {
                      undoWorkoutCompletion(workout.id);
                    } else {
                      completeWorkout(workout.id);
                    }
                  }}
                >
                  <Text style={{
                    color: isWorkoutCompleted(workout.id)
                      ? "#166534"
                      : "#FFFFFF",
                    fontWeight: "600",
                  }}>
                    {isWorkoutCompleted(workout.id)
                      ? "Completed - Undo"
                      : "Mark as Completed"}
                  </Text>
                </Pressable>
                <Pressable
                  style={{
                    backgroundColor: "#DCEBFF",
                    padding: 12,
                    borderRadius: 10,
                    marginTop: 10,
                    alignItems: "center",
                  }}
                  onPress={() =>
                    router.push({
                      pathname: "/add-workout",
                      params: {
                        workoutId: String(workout.id),
                      },
                    })
                  }
                >
                  <Text style={{
                    color: "#2455DE",
                    fontWeight: "600",
                  }}>
                    Edit Workout
                  </Text>
                </Pressable>
                <Pressable
                  style={{
                    backgroundColor: "#FEE2E2",
                    padding: 12,
                    borderRadius: 10,
                    marginTop: 10,
                    alignItems: "center",
                  }}
                  onPress={() =>
                    Alert.alert(
                      "Delete Workout",
                      `Are you sure you want to delete ${workout.name}?`,
                      [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Delete",
                          style: "destructive",
                          onPress: () => deleteWorkout(workout.id),
                        },
                      ]
                    )
                  }
                >
                  <Text style={{ color: "#DC2626", fontWeight: "600" }}>
                    Delete Workout
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        ))}

        <Pressable
          style={styles.addButton}
          onPress={() => router.push("/add-workout")}
        >
          <Ionicons
            name="add-outline"
            size={24}
            color="#FFFFFF"
          />

          <Text style={styles.buttonText}>Add Workout</Text>
        </Pressable>

        <Pressable style={styles.addButton} onPress={ async () => {
          try {
            const text = await getGroqChatCompletion("Here's the user's onboarding answers: " + JSON.stringify(answers));
            const plan = JSON.parse(text);
            const exercises = plan.exerciseList.map((exercise: {name: string; category: string; equipment: string; description: string; }, i: number) => ({
              id: 1000 + i,
              name: exercise.name,
              category: exercise.category,
              equipment: exercise.equipment,
              description: exercise.description,
            }));
            addWorkout({
            name: plan.name,
            day: "Fri",
            time: "5:00 PM",
            duration: plan.duration,
            exercises:exercises.length,
            icon: "fitness-outline",
            exerciseList: exercises,
          })
          } catch (error) {
            Alert.alert("Error generating plan", "" + error);
          }
          
        }}> 
        <Text style={styles.buttonText}>Generate Workout Plan</Text>
      </Pressable>
        <View style={styles.reminderCard}>
          <View style={styles.reminderIcon}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#2455DE"
            />
          </View>

          <View style={styles.workoutInfo}>
            <Text style={styles.reminderTitle}>
              Workout Reminders
            </Text>

            <Text style={styles.smallText}>
              Reminder preference
            </Text>
          </View>

          <Switch
            value={reminders}
            onValueChange={setReminders}
            trackColor={{
              false: "#D1D5DB",
              true: "#2455DE",
            }}
            thumbColor="#FFFFFF"
          />
        </View>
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

  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DCEBFF",
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    padding: 18,
    paddingBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#737780",
    marginTop: 6,
    marginBottom: 22,
  },

  calendarCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  calendar: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
    marginTop: 16,
  },

  day: {
    flex: 1,
    backgroundColor: "#F7F8FA",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    gap: 10,
  },

  selectedDay: {
    backgroundColor: "#DCEBFF",
  },

  dayText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#737780",
  },

  selectedDayText: {
    color: "#2455DE",
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  workoutDot: {
    backgroundColor: "#2455DE",
  },

  emptyDot: {
    backgroundColor: "transparent",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },

  link: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2455DE",
  },

  workoutCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },

  workoutRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  workoutIcon: {
    width: 58,
    height: 58,
    backgroundColor: "#DCEBFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  workoutInfo: {
    flex: 1,
    gap: 5,
  },

  workoutTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
  },

  smallText: {
    fontSize: 12,
    color: "#737780",
  },

  addButton: {
    backgroundColor: "#2455DE",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 10,
    marginBottom: 22,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  reminderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  reminderIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#DCEBFF",
    alignItems: "center",
    justifyContent: "center",
  },

  reminderTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#222222",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 12,
  },

  exerciseSection: {
    borderTopWidth: 1,
    borderTopColor: "#E2DACA",
    marginTop: 15,
    paddingTop: 15,
  },

  exerciseSectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 12,
  },

  exerciseItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  exerciseIcon: {
    width: 42,
    height: 42,
    backgroundColor: "#DCEBFF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  exerciseName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#222222",
  },

  removeButton: {
    backgroundColor: "#FEE2E2",
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyExercise: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  emptyExerciseText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222222",
  },

  addExerciseButton: {
    borderWidth: 1,
    borderColor: "#2455DE",
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  addExerciseText: {
    color: "#2455DE",
    fontSize: 14,
    fontWeight: "600",
  },
});




