import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks"];

const meals = [
  {
    id: 1,
    name: "Avocado Toast",
    category: "Breakfast",
    calories: 320,
    protein: 12,
    carbs: 35,
    fat: 15,
    description: "Whole grain toast with mashed avocado and boiled egg.",
  },
  {
    id: 2,
    name: "Chicken Rice Bowl",
    category: "Lunch",
    calories: 480,
    protein: 35,
    carbs: 58,
    fat: 12,
    description: "Grilled chicken with rice and mixed vegetables.",
  },
  {
    id: 3,
    name: "Grilled Salmon",
    category: "Dinner",
    calories: 450,
    protein: 32,
    carbs: 35,
    fat: 20,
    description: "Grilled salmon served with potatoes and vegetables.",
  },
  {
    id: 4,
    name: "Greek Yogurt",
    category: "Snacks",
    calories: 150,
    protein: 15,
    carbs: 18,
    fat: 2,
    description: "Greek yogurt topped with fresh berries.",
  },
  {
    id: 5,
    name: "Banana Oatmeal",
    category: "Breakfast",
    calories: 350,
    protein: 10,
    carbs: 55,
    fat: 10,
    description: "Oatmeal with banana, milk and cinnamon.",
  },
];

type Meal = (typeof meals)[number];

export default function Diet() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [loggedMeals, setLoggedMeals] = useState<Meal[]>([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [storageFailed, setStorageFailed] = useState(false);

  function getStorageKey() {
    const date = new Date();
    return `fitquest_meals_${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  const [storageKey, setStorageKey] = useState(getStorageKey);

  useEffect(() => {
    const timer = setInterval(() => {
      setStorageKey(getStorageKey());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadMeals() {
      try {
        const saved = await AsyncStorage.getItem(storageKey);
        const parsed = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(parsed)) {
          throw new Error("Invalid food log");
        }

        if (active) {
          setLoggedMeals(parsed);
          setStorageFailed(false);
          setLoadedKey(storageKey);
        }
      } catch (error) {
        if (active) {
          setStorageFailed(true);
          Alert.alert("Storage Error", "Could not load your meals.");
        }
      }
    }

    loadMeals();

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (storageFailed) {
      Alert.alert("Storage Error", "Meal storage failed to load.");
      return;
    }

    if (loadedKey !== storageKey) {
      Alert.alert("Please Wait", "Your food log is still loading.");
      return;
    }

    AsyncStorage.setItem(
      storageKey,
      JSON.stringify(loggedMeals)
    ).catch(() => {
      Alert.alert("Storage Error", "Could not save your meals.");
    });
  }, [loggedMeals, loadedKey, storageKey, storageFailed]);

  const totalCalories = loggedMeals.reduce(
    (total, meal) => total + meal.calories,
    0
  );

  const totalProtein = loggedMeals.reduce(
    (total, meal) => total + meal.protein,
    0
  );

  const totalCarbs = loggedMeals.reduce(
    (total, meal) => total + meal.carbs,
    0
  );

  const totalFat = loggedMeals.reduce(
    (total, meal) => total + meal.fat,
    0
  );

  const filteredMeals = meals.filter(
    (meal) =>
      (category === "All" || meal.category === category) &&
      meal.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function addMeal(meal: Meal) {
    if (storageFailed) {
      Alert.alert("Storage Error", "Meal storage failed to load.");
      return;
    }

    if (loadedKey !== storageKey) {
      Alert.alert("Please Wait", "Your food log is still loading.");
      return;
    }
    setLoggedMeals((previous) => [...previous, meal]);
  }

  function removeMeal(index: number) {
    if (storageFailed) {
      Alert.alert("Storage Error", "Meal storage failed to load.");
      return;
    }

    if (loadedKey !== storageKey) {
      Alert.alert("Please Wait", "Your food log is still loading.");
      return;
    }
    setLoggedMeals((previous) =>
      previous.filter((_, i) => i !== index)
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
            name="restaurant-outline"
            size={24}
            color="#2455DE"
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Meals For You</Text>

        <Text style={styles.subtitle}>
          Fuel your body and track your daily nutrition.
        </Text>

        <View style={styles.calorieCard}>
          <Text style={styles.sectionTitle}>Daily Nutrition</Text>

          <Text style={styles.calorieNumber}>
            {totalCalories}
          </Text>

          <Text style={styles.smallText}>Calories logged today</Text>

          <View style={styles.nutritionRow}>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionNumber}>
                {totalProtein}g
              </Text>
              <Text style={styles.smallText}>Protein</Text>
            </View>

            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionNumber}>
                {totalCarbs}g
              </Text>
              <Text style={styles.smallText}>Carbs</Text>
            </View>

            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionNumber}>
                {totalFat}g
              </Text>
              <Text style={styles.smallText}>Fat</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={22} color="#737780" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search meals..."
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

        <Text style={styles.sectionTitle}>Recommended Meals</Text>

        {filteredMeals.map((meal) => (
          <View key={meal.id} style={styles.mealCard}>
            <Pressable
              style={styles.mealRow}
              onPress={() =>
                setSelected(selected === meal.id ? null : meal.id)
              }
            >
              <View style={styles.mealIcon}>
                <Ionicons
                  name="restaurant-outline"
                  size={30}
                  color="#2455DE"
                />
              </View>

              <View style={styles.mealInfo}>
                <Text style={styles.mealName}>{meal.name}</Text>

                <Text style={styles.smallText}>
                  {meal.category} · {meal.calories} kcal
                </Text>

                <Text style={styles.proteinText}>
                  {meal.protein}g protein
                </Text>
              </View>

              <Ionicons
                name={
                  selected === meal.id
                    ? "chevron-down"
                    : "chevron-forward"
                }
                size={22}
                color="#2455DE"
              />
            </Pressable>

            {selected === meal.id && (
              <View style={styles.details}>
                <Text style={styles.description}>
                  {meal.description}
                </Text>

                <Text style={styles.smallText}>
                  Protein: {meal.protein}g · Carbs: {meal.carbs}g ·
                  Fat: {meal.fat}g
                </Text>

                <Pressable
                  style={styles.logButton}
                  onPress={() => {
    addMeal(meal);
  }}
                >
                  <Ionicons name="add-outline" size={22} color="white" />
                  <Text style={styles.buttonText}>Log Meal</Text>
                </Pressable>
              </View>
            )}
          </View>
        ))}

        {filteredMeals.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.smallText}>No meals found.</Text>
          </View>
        )}

        <View style={styles.logHeader}>
          <Text style={styles.sectionTitle}>Today's Food Log</Text>

          <Text style={styles.smallText}>
            {loggedMeals.length} meals
          </Text>
        </View>

        {loggedMeals.length === 0 && (
          <View style={styles.emptyCard}>
            <Ionicons
              name="nutrition-outline"
              size={32}
              color="#737780"
            />

            <Text style={styles.mealName}>No meals logged yet</Text>

            <Text style={styles.smallText}>
              Select a meal above to start your food log.
            </Text>
          </View>
        )}

        {loggedMeals.map((meal, index) => (
          <View key={`${meal.id}-${index}`} style={styles.loggedCard}>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>{meal.name}</Text>

              <Text style={styles.smallText}>
                {meal.category} · {meal.calories} kcal
              </Text>
            </View>

            <Pressable onPress={() => removeMeal(index)}>
              <Ionicons
                name="trash-outline"
                size={22}
                color="#DC4444"
              />
            </Pressable>
          </View>
        ))}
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },

  calorieCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
  },

  calorieNumber: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2455DE",
    marginTop: 16,
  },

  smallText: {
    fontSize: 12,
    color: "#737780",
  },

  nutritionRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 20,
  },

  nutritionItem: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 5,
  },

  nutritionNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222222",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    gap: 10,
    minHeight: 50,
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
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  activeCategory: {
    backgroundColor: "#2455DE",
    borderColor: "#2455DE",
  },

  categoryText: {
    fontSize: 13,
    color: "#222222",
    fontWeight: "500",
  },

  activeCategoryText: {
    color: "#FFFFFF",
  },

  mealCard: {
    backgroundColor: "#FFF5E4",
    borderRadius: 16,
    padding: 15,
    marginTop: 12,
  },

  mealRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  mealIcon: {
    width: 60,
    height: 60,
    backgroundColor: "#DCEBFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  mealInfo: {
    flex: 1,
    gap: 5,
  },

  mealName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
  },

  proteinText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2455DE",
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "#E2DACA",
    paddingTop: 15,
    marginTop: 15,
    gap: 10,
  },

  description: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 21,
  },

  logButton: {
    backgroundColor: "#2455DE",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  logHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 26,
    marginBottom: 14,
  },

  loggedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
});



