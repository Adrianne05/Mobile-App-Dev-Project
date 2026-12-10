import {Text, View, StyleSheet, ScrollView, Pressable} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Link} from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import {useSaved} from "@/context/SavedContext";

export default function Exercise() {
  const {saved} = useSaved();

  return (
    <SafeAreaView style = {styles.container} edges = {["top"]}>
      {/* header */}
      <View style = {styles.header}>
        <Text style = {styles.logo}>FitQuest</Text>

        {/* icon for header */}
        <Link href = "/exercise/searchExercise" asChild>
          <Pressable style = {styles.headerIcon}>
            <Ionicons name = "search-outline" size = {24} color = "#2455DE"/>
          </Pressable>
        </Link>
      </View>

      <ScrollView contentContainerStyle = {styles.content}>
        <Text style = {styles.title}>Saved Exercises</Text>

        <Text style = {styles.subtitle}>Find your saved workouts here!</Text>

        {/* saved exercise section */}
        {saved.map((exercise) => (
          <View key = {exercise.id} style = {styles.card}>
            <View style = {styles.icon}>
              <Ionicons name = "barbell-outline" size = {30} color = "#2455DE"/>
            </View>

            <View style = {styles.info}>
              <Text style = {styles.exerciseName}>{exercise.name}</Text>
              <Text style = {styles.description}>{exercise.category}, {exercise.equipment}</Text>
            </View>
          </View>
        ))}

        {/* no exercise saved section */}
        {saved.length === 0 && (
          <View style = {styles.emptyCard}>
            <Text style = {styles.name}>No exercise saved yet.</Text>
            <Text style = {styles.description}>Tap the search icon at the top to find and save exercises.</Text>
          </View>
        )}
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

  card: {
    backgroundColor: "#FFF5E4",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },

  icon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#DCEBFF",
    alignItems: "center",
    justifyContent: "center"
  },

  info: {
    flex: 1,
    gap: 5
  },

  exerciseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black"
  },

  description: {
    fontSize: 12,
    color: "#777b82"
  },

  emptyCard: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    gap: 10
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black"
  }
})