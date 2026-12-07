import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useWorkouts } from "../context/WorkoutContext";

const workoutTypes = [
  "Strength",
  "Cardio",
  "Full Body",
  "Flexibility",
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AddWorkout() {
  const router = useRouter();
  const { addWorkout, updateWorkout, workouts } = useWorkouts();
  const { workoutId } = useLocalSearchParams<{ workoutId?: string }>();
  const existingWorkout = workouts.find(
    (item) => item.id === Number(workoutId)
  );
  const isEditing = !!existingWorkout;

  const [name, setName] = useState(existingWorkout?.name ?? "");
  const [type, setType] = useState(
    existingWorkout?.icon === "bicycle-outline"
      ? "Cardio"
      : existingWorkout?.icon === "fitness-outline"
      ? "Full Body"
      : "Strength"
  );
  const [day, setDay] = useState(existingWorkout?.day ?? "Mon");
  const [duration, setDuration] = useState(existingWorkout ? String(parseInt(existingWorkout.duration, 10)) : "45");
  const [time, setTime] = useState(existingWorkout?.time ?? "5:00 PM");

  function saveWorkout() {
    if (!name.trim()) {
      Alert.alert(
        "Missing information",
        "Enter a workout name."
      );
      return;
    }

    if (
      !duration.trim() ||
      !Number.isSafeInteger(Number(duration)) ||
      Number(duration) <= 0
    ) {
      Alert.alert(
        "Invalid duration",
        "Enter a valid workout duration."
      );
      return;
    }

    if (
      !/^(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i.test(
        time.trim()
      )
    ) {
      Alert.alert(
        "Invalid time",
        "Enter a time like 5:00 PM."
      );
      return;
    }

    const icon =
      type === "Cardio"
        ? "bicycle-outline"
        : type === "Strength"
        ? "barbell-outline"
        : "fitness-outline";

    if (existingWorkout) {
      updateWorkout(existingWorkout.id, {
        name: name.trim(),
        day,
        duration: `${Number(duration)} minutes`,
        time: time.trim().toUpperCase(),
        icon,
      });

      Alert.alert(
        "Workout Updated",
        "Your changes have been saved.",
        [{ text: "OK", onPress: () => router.back() }]
      );
      return;
    }

    addWorkout({
      name: name.trim(),
      day: day,
      duration: `${Number(duration)} minutes`,
      time: time.trim().toUpperCase(),
      exercises: 0,
      icon: icon,
      exerciseList: [],
    });

    Alert.alert(
      "Workout Added",
      "Your workout has been added to your schedule.",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#2455DE"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          {isEditing ? "Edit Workout" : "Add Workout"}
        </Text>

        <View style={styles.headerIcon}>
          <Ionicons
            name="barbell-outline"
            size={24}
            color="#2455DE"
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>
          {isEditing ? "Edit Your Workout" : "Create a Workout"}
        </Text>

        <Text style={styles.subtitle}>
          Customize your workout schedule.
        </Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>
            Workout Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Upper Body Workout"
            placeholderTextColor="#737780"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>
            Workout Type
          </Text>

          <View style={styles.typeContainer}>
            {workoutTypes.map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.typeButton,
                  type === item && styles.selectedButton,
                ]}
                onPress={() => setType(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    type === item && styles.selectedText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>
            Select Day
          </Text>

          <View style={styles.dayContainer}>
            {days.map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.dayButton,
                  day === item && styles.selectedButton,
                ]}
                onPress={() => setDay(item)}
              >
                <Text
                  style={[
                    styles.dayText,
                    day === item && styles.selectedText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>
            Duration (minutes)
          </Text>

          <View style={styles.inputRow}>
            <Ionicons
              name="timer-outline"
              size={22}
              color="#2455DE"
            />

            <TextInput
              style={styles.rowInput}
              value={duration}
              onChangeText={setDuration}
              keyboardType="number-pad"
              placeholder="45"
              placeholderTextColor="#737780"
            />
          </View>

          <Text style={styles.label}>
            Workout Time
          </Text>

          <View style={styles.inputRow}>
            <Ionicons
              name="time-outline"
              size={22}
              color="#2455DE"
            />

            <TextInput
              style={styles.rowInput}
              value={time}
              onChangeText={setTime}
              placeholder="5:00 PM"
              placeholderTextColor="#737780"
            />
          </View>
        </View>

        <Pressable
          style={styles.saveButton}
          onPress={saveWorkout}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="white"
          />

          <Text style={styles.saveText}>
            {isEditing ? "Save Changes" : "Save Workout"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>
            Cancel
          </Text>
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
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#222222",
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
    marginBottom: 24,
  },

  formCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 18,
    padding: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222222",
    marginBottom: 10,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    fontSize: 15,
    color: "#222222",
    marginBottom: 12,
  },

  typeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 12,
  },

  typeButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  selectedButton: {
    backgroundColor: "#2455DE",
    borderColor: "#2455DE",
  },

  optionText: {
    fontSize: 14,
    color: "#222222",
  },

  selectedText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  dayContainer: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 12,
  },

  dayButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },

  dayText: {
    fontSize: 11,
    color: "#222222",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 12,
  },

  rowInput: {
    flex: 1,
    fontSize: 15,
    color: "#222222",
    paddingVertical: 14,
  },

  saveButton: {
    backgroundColor: "#2455DE",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
  },

  saveText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  cancelButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2455DE",
    padding: 14,
    alignItems: "center",
    marginTop: 12,
  },

  cancelText: {
    color: "#2455DE",
    fontSize: 15,
    fontWeight: "600",
  },
});
