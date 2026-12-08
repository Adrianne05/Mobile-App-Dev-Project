export type Meal = {
  id: number;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
};

export const meals = [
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