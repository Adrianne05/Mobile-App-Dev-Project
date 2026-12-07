import { useState } from "react";
import { useWorkouts } from "../../context/WorkoutContext";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const sampleThisWeek = {
  weight: [65, 64.8, 64.8, 64.5, 64.4, 64.2, 64],
  calories: [250, 320, 0, 280, 0, 350, 0],
  minutes: [30, 45, 0, 30, 0, 45, 0],
};

const sampleLastWeek = {
  weight: [65.5, 65.4, 65.3, 65.2, 65.2, 65.1, 65],
  calories: [200, 280, 0, 250, 0, 300, 0],
  minutes: [20, 40, 0, 30, 0, 35, 0],
};

type ChartProps = {
  title: string;
  unit: string;
  values: number[];
  previousValues: number[];
};

function ProgressChart({
  title,
  unit,
  values,
  previousValues,
}: ChartProps) {
  const max = Math.max(...values, ...previousValues, 1);

  return (
    <View style={styles.chartCard}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={styles.blueDot} />
          <Text style={styles.smallText}>Selected week</Text>
        </View>

        <View style={styles.legendItem}>
          <View style={styles.greenDot} />
          <Text style={styles.smallText}>Other week</Text>
        </View>
      </View>

      <View style={styles.chart}>
        {days.map((day, index) => (
          <View key={day} style={styles.chartColumn}>
            <View style={styles.barGroup}>
              <View
                style={[
                  styles.blueBar,
                  { height: (values[index] / max) * 110 },
                ]}
              />

              <View
                style={[
                  styles.greenBar,
                  { height: (previousValues[index] / max) * 110 },
                ]}
              />
            </View>

            <Text style={styles.dayLabel}>{day}</Text>
          </View>
        ))}
      </View>

      <View style={styles.chartFooter}>
        <Text style={styles.smallText}>Highest recorded</Text>

        <Text style={styles.chartValue}>
          {Math.max(...values)} {unit}
        </Text>
      </View>
    </View>
  );
}

export default function Stats() {
  const [week, setWeek] = useState("This Week");

  const { completedWorkouts } = useWorkouts();

  function getWeekData(offset: number) {
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);

    monday.setDate(
      monday.getDate() - ((monday.getDay() + 6) % 7) + offset * 7
    );

    const dates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(date.getDate() + index);

      return `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}-${String(
        date.getDate()
      ).padStart(2, "0")}`;
    });

    const records = completedWorkouts.filter(
      (workout) => dates.includes(workout.date)
    );

    const minutes = dates.map((date) =>
      records
        .filter((workout) => workout.date === date)
        .reduce((total, workout) => total + workout.minutes, 0)
    );

    return {
      minutes,
      workouts: records.length,
      weight: offset === 0
        ? sampleThisWeek.weight
        : sampleLastWeek.weight,
      calories: offset === 0
        ? sampleThisWeek.calories
        : sampleLastWeek.calories,
    };
  }

  const thisWeek = getWeekData(0);
  const lastWeek = getWeekData(-1);

  const data = week === "This Week" ? thisWeek : lastWeek;
  const previous = week === "This Week" ? lastWeek : thisWeek;

  const totalMinutes = data.minutes.reduce(
    (total, minutes) => total + minutes,
    0
  );

  const totalCalories = data.calories.reduce(
    (total, calories) => total + calories,
    0
  );

  const totalWorkouts = data.workouts;

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right"]}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>FitQuest</Text>

        <View style={styles.headerIcon}>
          <Ionicons
            name="stats-chart-outline"
            size={24}
            color="#2455DE"
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Your Progress</Text>

        <Text style={styles.subtitle}>
          Track your progress and celebrate your achievements.
        </Text>

        <View style={styles.weekSelector}>
          {["Last Week", "This Week"].map((item) => (
            <Pressable
              key={item}
              style={[
                styles.weekButton,
                week === item && styles.activeWeek,
              ]}
              onPress={() => setWeek(item)}
            >
              <Text
                style={[
                  styles.weekText,
                  week === item && styles.activeWeekText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Weekly Overview</Text>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Ionicons
              name="barbell-outline"
              size={25}
              color="#2455DE"
            />

            <Text style={styles.summaryNumber}>
              {totalWorkouts}
            </Text>

            <Text style={styles.smallText}>Workouts</Text>
          </View>

          <View style={styles.summaryCard}>
            <Ionicons
              name="flame-outline"
              size={25}
              color="#2455DE"
            />

            <Text style={styles.summaryNumber}>
              {totalCalories}
            </Text>

            <Text style={styles.smallText}>Sample Calories</Text>
          </View>

          <View style={styles.summaryCard}>
            <Ionicons
              name="time-outline"
              size={25}
              color="#2455DE"
            />

            <Text style={styles.summaryNumber}>
              {totalMinutes}
            </Text>

            <Text style={styles.smallText}>Minutes</Text>
          </View>
        </View>

        <ProgressChart
          title="Weight (Sample)"
          unit="kg"
          values={data.weight}
          previousValues={previous.weight}
        />

        <ProgressChart
          title="Calories Burned (Sample)"
          unit="kcal"
          values={data.calories}
          previousValues={previous.calories}
        />

        <ProgressChart
          title="Minutes Worked Out"
          unit="min"
          values={data.minutes}
          previousValues={previous.minutes}
        />

        <Text style={styles.note}>
          Workout counts and minutes use completed workouts. Weight and calories are sample data.
        </Text>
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
    lineHeight: 20,
  },

  weekSelector: {
    flexDirection: "row",
    backgroundColor: "#FFF5E4",
    padding: 5,
    borderRadius: 12,
    marginBottom: 24,
    gap: 5,
  },

  weekButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 9,
    alignItems: "center",
  },

  activeWeek: {
    backgroundColor: "#2455DE",
  },

  weekText: {
    color: "#222222",
    fontSize: 14,
    fontWeight: "500",
  },

  activeWeekText: {
    color: "#FFFFFF",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },

  summaryRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
    marginBottom: 24,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  summaryNumber: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#222222",
  },

  smallText: {
    fontSize: 12,
    color: "#737780",
  },

  chartCard: {
    backgroundColor: "#FFF5E4",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },

  legend: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 16,
    marginVertical: 16,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  blueDot: {
    width: 9,
    height: 9,
    borderRadius: 3,
    backgroundColor: "#2455DE",
  },

  greenDot: {
    width: 9,
    height: 9,
    borderRadius: 3,
    backgroundColor: "#45B8A0",
  },

  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
  },

  chartColumn: {
    flex: 1,
    alignItems: "center",
  },

  barGroup: {
    height: 120,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 3,
  },

  blueBar: {
    width: 8,
    backgroundColor: "#2455DE",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },

  greenBar: {
    width: 8,
    backgroundColor: "#45B8A0",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },

  dayLabel: {
    fontSize: 10,
    color: "#737780",
    marginTop: 10,
  },

  chartFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
  },

  chartValue: {
    fontSize: 14,
    color: "#2455DE",
    fontWeight: "bold",
  },

  note: {
    fontSize: 12,
    color: "#737780",
    textAlign: "center",
    marginVertical: 10,
  },
});

