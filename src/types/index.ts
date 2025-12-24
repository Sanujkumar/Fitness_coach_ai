export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goal: 'weight_loss' | 'muscle_gain' | 'general_fitness' | 'strength' | 'endurance';
  workoutLocation: 'home' | 'gym' | 'outdoor' | 'hybrid';
  dietPreference: 'no_preference' | 'vegetarian' | 'vegan' | 'keto' | 'paleo' | 'mediterranean';
  workoutDaysPerWeek: number;
  workoutDuration: number;
  sleepHours?: number;
  stressLevel?: 'low' | 'moderate' | 'high';
  injuries?: string;
  medications?: string;
  waterIntake?: number;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest?: string;
  duration?: string;
  instructions?: string;
  notes?: string;
  image?: string;
  imageUrl?: string;
}

export interface Meal {
  name: string;
  description?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat?: number;
  fats?: number;
  image?: string;
  imageUrl?: string;
}

export interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

export interface DietDay {
  day: string;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snacks?: Meal[];
  };
  totalCalories: number;
}

export interface FitnessPlan {
  id: string;
  userProfile: UserProfile;
  workoutPlan: WorkoutDay[];
  dietPlan: DietDay[];
  tips?: string[];
  motivation?: string;
  createdAt: string;
}
