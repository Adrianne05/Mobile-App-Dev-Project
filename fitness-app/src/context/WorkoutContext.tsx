
import { createContext, useContext, useState, ReactNode } from "react";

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

const WorkoutContext = createContext<WorkoutContextType | undefined>(
  undefined
);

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

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] =
    useState<Workout[]>(initialWorkouts);

  const [completedWorkouts, setCompletedWorkouts] =
    useState<CompletedWorkout[]>([]);

  function addWorkout(workout: Omit<Workout, "id">) {
    setWorkouts((previous) => [
      ...previous,
      {
        ...workout,
        id: Math.max(0, ...previous.map((item) => item.id)) + 1,
        exerciseList: workout.exerciseList ?? [],
        exercises: workout.exerciseList?.length ?? 0,
      },
    ]);
  }

  function addExerciseToWorkout(
    workoutId: number,
    exercise: Exercise
  ) {
    setWorkouts((previous) =>
      previous.map((workout) => {
        if (workout.id !== workoutId) {
          return workout;
        }

        const currentExercises = workout.exerciseList ?? [];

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
        ).filter((exercise) => exercise.id !== exerciseId);

        return {
          ...workout,
          exerciseList: updatedExercises,
          exercises: updatedExercises.length,
        };
      })
    );
  }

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
        id: Math.max(0, ...previous.map((item) => item.id)) + 1,
        workoutId: workout.id,
        name: workout.name,
        date: today,
        minutes: parseInt(workout.duration, 10) || 0,
        exercises: workout.exercises,
      };

      return [...previous, completedWorkout];
    });
  }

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

  function isWorkoutCompleted(workoutId: number) {
    const today = getTodayDate();

    return completedWorkouts.some(
      (item) =>
        item.workoutId === workoutId &&
        item.date === today
    );
  }

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        completedWorkouts,
        addWorkout,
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
