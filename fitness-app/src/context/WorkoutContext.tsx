import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  ActivityIndicator,
  Alert,
} from "react-native";

const STORAGE_KEY = "fitquest_workout_data";

export type Exercise = {
  id: number;
  name: string;
  category: string;
  equipment: string;
  description: string;
};

type Workout = {
  id: number;
  name: string;
  day: string;
  duration: string;
  time: string;
  exercises: number;
  icon: "barbell-outline" | "bicycle-outline" | "fitness-outline";
  exerciseList?: Exercise[];
};

export type CompletedWorkout = {
  id: number;
  workoutId: number;
  name: string;
  date: string;
  minutes: number;
  exercises: number;
};

type WorkoutContextType = {
  workouts: Workout[];
  completedWorkouts: CompletedWorkout[];
  addWorkout: (workout: Omit<Workout, "id">) => void;
  deleteWorkout: (workoutId: number) => void;
  updateWorkout: (
    workoutId: number,
    updates: Partial<Pick<Workout, "name" | "day" | "duration" | "time" | "icon">>
  ) => void;
  addExerciseToWorkout: (
    workoutId: number,
    exercise: Exercise
  ) => void;
  removeExerciseFromWorkout: (
    workoutId: number,
    exerciseId: number
  ) => void;
  completeWorkout: (workoutId: number) => void;
  undoWorkoutCompletion: (workoutId: number) => void;
  isWorkoutCompleted: (workoutId: number) => boolean;
};

const WorkoutContext = createContext<
  WorkoutContextType | undefined
>(undefined);

const initialWorkouts: Workout[] = [
  {
    id: 1,
    name: "Upper Body",
    day: "Tue",
    duration: "45 minutes",
    time: "5:00 PM",
    exercises: 0,
    icon: "barbell-outline",
    exerciseList: [],
  },
  {
    id: 2,
    name: "Cardio",
    day: "Thu",
    duration: "30 minutes",
    time: "5:00 PM",
    exercises: 0,
    icon: "bicycle-outline",
    exerciseList: [],
  },
  {
    id: 3,
    name: "Lower Body",
    day: "Sat",
    duration: "45 minutes",
    time: "5:00 PM",
    exercises: 0,
    icon: "fitness-outline",
    exerciseList: [],
  },
];

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function WorkoutProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [workouts, setWorkouts] =
    useState<Workout[]>(initialWorkouts);

  const [completedWorkouts, setCompletedWorkouts] =
    useState<CompletedWorkout[]>([]);

  const [loading, setLoading] = useState(true);
  const [storageReady, setStorageReady] = useState(false);

  // Load saved workout data when the app starts
  useEffect(() => {
    async function loadWorkoutData() {
      try {
        const savedData = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (savedData !== null) {
          const parsedData = JSON.parse(savedData);

          if (
            !Array.isArray(parsedData.workouts) ||
            !Array.isArray(parsedData.completedWorkouts)
          ) {
            throw new Error("Invalid saved workout data");
          }

          setWorkouts(parsedData.workouts);
          setCompletedWorkouts(
            parsedData.completedWorkouts
          );
        }

        setStorageReady(true);
      } catch (error) {
        console.error("Unable to load workout data:", error);

        Alert.alert(
          "Storage Error",
          "Unable to load saved workouts. Changes will not be saved during this session."
        );
      } finally {
        setLoading(false);
      }
    }

    loadWorkoutData();
  }, []);

  // Automatically save whenever workout data changes
  useEffect(() => {
    if (loading || !storageReady) return;

    async function saveWorkoutData() {
      try {
        const data = JSON.stringify({
          workouts,
          completedWorkouts,
        });

        await AsyncStorage.setItem(STORAGE_KEY, data);
      } catch (error) {
        console.error("Unable to save workout data:", error);

        Alert.alert(
          "Storage Error",
          "Your workout changes could not be saved."
        );
      }
    }

    saveWorkoutData();
  }, [workouts, completedWorkouts, loading, storageReady]);

  // Add a new workout
  function addWorkout(workout: Omit<Workout, "id">) {
    setWorkouts((previous) => [
      ...previous,
      {
        ...workout,
        id:
          Math.max(
            0,
            ...previous.map((item) => item.id),
            ...completedWorkouts.map((item) => item.workoutId)
          ) + 1,
        exerciseList: workout.exerciseList ?? [],
        exercises: workout.exerciseList?.length ?? 0,
      },
    ]);
  }

  function updateWorkout(
    workoutId: number,
    updates: Partial<Pick<Workout, "name" | "day" | "duration" | "time" | "icon">>
  ) {
    setWorkouts((previous) =>
      previous.map((workout) =>
        workout.id === workoutId
          ? { ...workout, ...updates }
          : workout
      )
    );
  }

  function deleteWorkout(workoutId: number) {
    setWorkouts((previous) =>
      previous.filter((workout) => workout.id !== workoutId)
    );
  }

  // Add an exercise to a workout
  function addExerciseToWorkout(
    workoutId: number,
    exercise: Exercise
  ) {
    setWorkouts((previous) =>
      previous.map((workout) => {
        if (workout.id !== workoutId) {
          return workout;
        }

        const currentExercises =
          workout.exerciseList ?? [];

        const alreadyExists = currentExercises.some(
          (item) => item.id === exercise.id
        );

        if (alreadyExists) {
          return workout;
        }

        const updatedExercises = [
          ...currentExercises,
          exercise,
        ];

        return {
          ...workout,
          exerciseList: updatedExercises,
          exercises: updatedExercises.length,
        };
      })
    );
  }

  // Remove an exercise from a workout
  function removeExerciseFromWorkout(
    workoutId: number,
    exerciseId: number
  ) {
    setWorkouts((previous) =>
      previous.map((workout) => {
        if (workout.id !== workoutId) {
          return workout;
        }

        const updatedExercises = (
          workout.exerciseList ?? []
        ).filter(
          (exercise) => exercise.id !== exerciseId
        );

        return {
          ...workout,
          exerciseList: updatedExercises,
          exercises: updatedExercises.length,
        };
      })
    );
  }

  // Mark a workout as completed
  function completeWorkout(workoutId: number) {
    const workout = workouts.find(
      (item) => item.id === workoutId
    );

    if (!workout) return;

    const today = getTodayDate();

    setCompletedWorkouts((previous) => {
      const alreadyCompleted = previous.some(
        (item) =>
          item.workoutId === workoutId &&
          item.date === today
      );

      if (alreadyCompleted) {
        return previous;
      }

      const completedWorkout: CompletedWorkout = {
        id:
          Math.max(
            0,
            ...previous.map((item) => item.id)
          ) + 1,
        workoutId: workout.id,
        name: workout.name,
        date: today,
        minutes: parseInt(workout.duration, 10) || 0,
        exercises: workout.exercises,
      };

      return [...previous, completedWorkout];
    });
  }

  // Undo workout completion
  function undoWorkoutCompletion(workoutId: number) {
    const today = getTodayDate();

    setCompletedWorkouts((previous) =>
      previous.filter(
        (item) =>
          !(
            item.workoutId === workoutId &&
            item.date === today
          )
      )
    );
  }

  // Check whether a workout is completed today
  function isWorkoutCompleted(workoutId: number) {
    const today = getTodayDate();

    return completedWorkouts.some(
      (item) =>
        item.workoutId === workoutId &&
        item.date === today
    );
  }

  // Wait until stored data has loaded
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F7F8FA",
        }}
      >
        <ActivityIndicator
          size="large"
          color="#2455DE"
        />

        <Text
          style={{
            marginTop: 15,
            color: "#737780",
            fontSize: 14,
          }}
        >
          Loading your workouts...
        </Text>
      </View>
    );
  }

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        completedWorkouts,
        addWorkout,
        deleteWorkout,
        updateWorkout,
        addExerciseToWorkout,
        removeExerciseFromWorkout,
        completeWorkout,
        undoWorkoutCompletion,
        isWorkoutCompleted,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw new Error("WorkoutProvider is missing");
  }

  return context;
}

