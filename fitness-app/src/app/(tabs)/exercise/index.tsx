
import { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Modal,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useWorkouts, Exercise } from "../../../context/WorkoutContext";

const categories = ["All", "Chest", "Back", "Legs", "Arms", "Core"];

const exercises: Exercise[] = [
  {
    id: 1,
    name: "Push-ups",
    category: "Chest",
    equipment: "Bodyweight",
    description: "Lower your chest toward the floor and push back up.",
  },
  {
    id: 2,
    name: "Bench Press",
    category: "Chest",
    equipment: "Dumbbells",
    description: "Lie on a bench and press the dumbbells upward.",
  },
  {
    id: 3,
    name: "Lat Pulldown",
    category: "Back",
    equipment: "Machine",
    description: "Pull the bar toward your upper chest and slowly release.",
  },
  {
    id: 4,
    name: "Squats",
    category: "Legs",
    equipment: "Bodyweight",
    description: "Bend your knees and hips, then return to standing.",
  },
  {
    id: 5,
    name: "Bicep Curls",
    category: "Arms",
    equipment: "Dumbbells",
    description: "Curl the dumbbells toward your shoulders.",
  },
  {
    id: 6,
    name: "Plank",
    category: "Core",
    equipment: "Bodyweight",
    description: "Keep your body straight while resting on your forearms.",
  },
];

export default function Exercises() {
  const { workouts, addExerciseToWorkout } = useWorkouts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedExercise, setSelectedExercise] =
    useState<Exercise | null>(null);

  const filteredExercises = exercises.filter(
    (exercise) =>
      (category === "All" || exercise.category === category) &&
      exercise.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function openWorkoutModal(exercise: Exercise) {
    setSelectedExercise(exercise);
    setModalVisible(true);
  }

  function handleAddExercise(workoutId: number) {
    if (!selectedExercise) return;

    const workout = workouts.find((item) => item.id === workoutId);

    if (!workout) return;

    const alreadyExists = workout.exerciseList?.some(
      (item) => item.id === selectedExercise.id
    );

    if (alreadyExists) {
      Alert.alert(
        "Already Added",
        "This exercise is already in your workout."
      );
      return;
    }

    addExerciseToWorkout(workoutId, selectedExercise);

    setModalVisible(false);

    Alert.alert(
      "Exercise Added",
      `${selectedExercise.name} was added to ${workout.name}.`
    );

    setSelectedExercise(null);
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right"]}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>FitQuest</Text>

        <View style={styles.headerIcon}>
          <Ionicons name="barbell-outline" size={24} color="#2455DE" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Exercises</Text>

        <Text style={styles.subtitle}>
          Find the right exercise for your workout.
        </Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={22} color="#737780" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises..."
            placeholderTextColor="#737780"
            value={search}
            onChangeText={setSearch}
          />

          {search !== "" && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={22} color="#737780" />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categories.map((item) => (
            <Pressable
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.activeCategory,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.activeCategoryText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exercise Library</Text>

          <Text style={styles.smallText}>
            {filteredExercises.length} exercises
          </Text>
        </View>

        {filteredExercises.map((exercise) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <Pressable
              style={styles.exerciseRow}
              onPress={() =>
                setSelected(
                  selected === exercise.id ? null : exercise.id
                )
              }
            >
              <View style={styles.exerciseIcon}>
                <Ionicons
                  name="barbell-outline"
                  size={30}
                  color="#2455DE"
                />
              </View>

              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>
                  {exercise.name}
                </Text>

                <Text style={styles.smallText}>
                  {exercise.category} · {exercise.equipment}
                </Text>
              </View>

              <Ionicons
                name={
                  selected === exercise.id
                    ? "chevron-down"
                    : "chevron-forward"
                }
                size={22}
                color="#2455DE"
              />
            </Pressable>

            {selected === exercise.id && (
              <View style={styles.details}>
                <Text style={styles.detailsTitle}>
                  How to perform
                </Text>

                <Text style={styles.description}>
                  {exercise.description}
                </Text>

                <Pressable
                  style={styles.addButton}
                  onPress={() => openWorkoutModal(exercise)}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={22}
                    color="#FFFFFF"
                  />

                  <Text style={styles.addButtonText}>
                    Add to Workout
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        ))}

        {filteredExercises.length === 0 && (
          <View style={styles.emptyCard}>
            <Ionicons name="search-outline" size={32} color="#737780" />

            <Text style={styles.exerciseName}>
              No exercises found
            </Text>

            <Text style={styles.smallText}>
              Try a different search or category.
            </Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Select Workout
              </Text>

              <Pressable
                onPress={() => setModalVisible(false)}
              >
                <Ionicons
                  name="close-outline"
                  size={28}
                  color="#222222"
                />
              </Pressable>
            </View>

            <Text style={styles.modalSubtitle}>
              Add {selectedExercise?.name} to your workout plan.
            </Text>

            <ScrollView style={styles.workoutList}>
              {workouts.map((workout) => (
                <Pressable
                  key={workout.id}
                  style={styles.workoutOption}
                  onPress={() => handleAddExercise(workout.id)}
                >
                  <View style={styles.workoutIcon}>
                    <Ionicons
                      name={workout.icon}
                      size={24}
                      color="#2455DE"
                    />
                  </View>

                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>
                      {workout.name}
                    </Text>

                    <Text style={styles.smallText}>
                      {workout.day} · {workout.exercises} exercises
                    </Text>
                  </View>

                  <Ionicons
                    name="add-circle-outline"
                    size={25}
                    color="#2455DE"
                  />
                </Pressable>
              ))}

              {workouts.length === 0 && (
                <Text style={styles.description}>
                  Create a workout plan before adding exercises.
                </Text>
              )}
            </ScrollView>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    minHeight: 50,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#222222",
    paddingVertical: 12,
  },

  categories: {
    gap: 8,
    paddingVertical: 18,
  },

  categoryButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  activeCategory: {
    backgroundColor: "#2455DE",
    borderColor: "#2455DE",
  },

  categoryText: {
    color: "#222222",
    fontSize: 13,
    fontWeight: "500",
  },

  activeCategoryText: {
    color: "#FFFFFF",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },

  exerciseCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },

  exerciseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  exerciseIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#DCEBFF",
    alignItems: "center",
    justifyContent: "center",
  },

  exerciseInfo: {
    flex: 1,
    gap: 5,
  },

  exerciseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
  },

  smallText: {
    fontSize: 12,
    color: "#737780",
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "#E2DACA",
    marginTop: 15,
    paddingTop: 15,
  },

  detailsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "#555555",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
    gap: 10,
  },

  addButton: {
    backgroundColor: "#2455DE",
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 24,
  },

  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    maxHeight: "80%",
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222222",
  },

  modalSubtitle: {
    fontSize: 14,
    color: "#737780",
    marginTop: 8,
    marginBottom: 20,
  },

  workoutList: {
    flexGrow: 0,
  },

  workoutOption: {
    backgroundColor: "#FFF5E4",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  workoutIcon: {
    backgroundColor: "#DCEBFF",
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButton: {
    padding: 14,
    alignItems: "center",
    marginTop: 10,
  },

  cancelButtonText: {
    color: "#2455DE",
    fontWeight: "bold",
    fontSize: 15,
  },
});
