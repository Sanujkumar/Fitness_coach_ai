import { UserProfile, FitnessPlan, WorkoutDay, DietDay } from '@/types';

export function generateMockPlan(userProfile: UserProfile): FitnessPlan {
  const workoutPlan: WorkoutDay[] = [];
  const daysPerWeek = userProfile.workoutDaysPerWeek || 3;

  // Generate workout days based on goal and days per week
  const workoutTemplates = getWorkoutTemplates(userProfile.goal, userProfile.fitnessLevel);

  for (let i = 0; i < daysPerWeek; i++) {
    workoutPlan.push(workoutTemplates[i % workoutTemplates.length]);
  }

  // Generate diet plan
  const dietPlan: DietDay[] = [{
    day: 'Daily',
    meals: {
      breakfast: getMockMeal('breakfast', userProfile.dietPreference, 500),
      lunch: getMockMeal('lunch', userProfile.dietPreference, 600),
      dinner: getMockMeal('dinner', userProfile.dietPreference, 650),
      snacks: [getMockMeal('snacks', userProfile.dietPreference, 250)]
    },
    totalCalories: 2000
  }];

  return {
    id: `mock-plan-${Date.now()}`,
    userProfile,
    workoutPlan,
    dietPlan,
    tips: getMockTips(userProfile.goal),
    motivation: getMockMotivation(),
    createdAt: new Date().toISOString(),
  };
}

function getWorkoutTemplates(goal: string, level: string): WorkoutDay[] {
  const templates: Record<string, WorkoutDay[]> = {
    muscle_gain: [
      {
        day: 'Day 1 - Chest & Triceps',
        exercises: [
          { name: 'Barbell Bench Press', sets: 4, reps: '8-10', rest: '90s', image: '', notes: 'Focus on controlled descent' },
          { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '60s', image: '', notes: 'Squeeze at the top' },
          { name: 'Cable Flyes', sets: 3, reps: '12-15', rest: '45s', image: '', notes: 'Feel the stretch' },
          { name: 'Tricep Dips', sets: 3, reps: '10-12', rest: '60s', image: '', notes: 'Lean forward slightly' },
          { name: 'Overhead Tricep Extension', sets: 3, reps: '12-15', rest: '45s', image: '', notes: 'Keep elbows stable' }
        ]
      },
      {
        day: 'Day 2 - Back & Biceps',
        exercises: [
          { name: 'Pull-ups', sets: 4, reps: '8-10', rest: '90s', image: '', notes: 'Full range of motion' },
          { name: 'Barbell Rows', sets: 4, reps: '8-10', rest: '90s', image: '', notes: 'Pull to lower chest' },
          { name: 'Lat Pulldowns', sets: 3, reps: '10-12', rest: '60s', image: '', notes: 'Controlled negative' },
          { name: 'Barbell Curls', sets: 3, reps: '10-12', rest: '60s', image: '', notes: 'No swinging' },
          { name: 'Hammer Curls', sets: 3, reps: '12-15', rest: '45s', image: '', notes: 'Keep elbows stationary' }
        ]
      },
      {
        day: 'Day 3 - Legs & Shoulders',
        exercises: [
          { name: 'Squats', sets: 4, reps: '8-10', rest: '120s', image: '', notes: 'Break parallel' },
          { name: 'Romanian Deadlifts', sets: 3, reps: '10-12', rest: '90s', image: '', notes: 'Feel the hamstrings' },
          { name: 'Leg Press', sets: 3, reps: '12-15', rest: '60s', image: '', notes: 'Full ROM' },
          { name: 'Overhead Press', sets: 4, reps: '8-10', rest: '90s', image: '', notes: 'Brace your core' },
          { name: 'Lateral Raises', sets: 3, reps: '12-15', rest: '45s', image: '', notes: 'Control the weight' }
        ]
      }
    ],
    weight_loss: [
      {
        day: 'Day 1 - Full Body Circuit',
        exercises: [
          { name: 'Jump Rope', sets: 4, reps: '60s', rest: '30s', image: '', notes: 'High intensity' },
          { name: 'Burpees', sets: 3, reps: '15', rest: '45s', image: '', notes: 'Full extension' },
          { name: 'Mountain Climbers', sets: 3, reps: '30', rest: '30s', image: '', notes: 'Fast pace' },
          { name: 'Kettlebell Swings', sets: 3, reps: '20', rest: '45s', image: '', notes: 'Hip hinge movement' },
          { name: 'Plank', sets: 3, reps: '60s', rest: '30s', image: '', notes: 'Tight core' }
        ]
      },
      {
        day: 'Day 2 - Cardio & Strength',
        exercises: [
          { name: 'Treadmill Intervals', sets: 6, reps: '2min', rest: '1min', image: '', notes: 'Sprint intervals' },
          { name: 'Goblet Squats', sets: 3, reps: '15', rest: '45s', image: '', notes: 'Deep squats' },
          { name: 'Push-ups', sets: 3, reps: '15-20', rest: '45s', image: '', notes: 'Chest to ground' },
          { name: 'Dumbbell Rows', sets: 3, reps: '12', rest: '45s', image: '', notes: 'Each arm' },
          { name: 'Bicycle Crunches', sets: 3, reps: '30', rest: '30s', image: '', notes: 'Controlled movement' }
        ]
      }
    ],
    general_fitness: [
      {
        day: 'Day 1 - Upper Body',
        exercises: [
          { name: 'Push-ups', sets: 3, reps: '12-15', rest: '60s', image: '', notes: 'Maintain form' },
          { name: 'Dumbbell Rows', sets: 3, reps: '12', rest: '60s', image: '', notes: 'Each side' },
          { name: 'Shoulder Press', sets: 3, reps: '10-12', rest: '60s', image: '', notes: 'Controlled motion' },
          { name: 'Bicep Curls', sets: 3, reps: '12', rest: '45s', image: '', notes: 'Full extension' },
          { name: 'Tricep Dips', sets: 3, reps: '10-12', rest: '45s', image: '', notes: 'Use bench' }
        ]
      },
      {
        day: 'Day 2 - Lower Body',
        exercises: [
          { name: 'Bodyweight Squats', sets: 3, reps: '15', rest: '60s', image: '', notes: 'Deep squats' },
          { name: 'Lunges', sets: 3, reps: '12', rest: '60s', image: '', notes: 'Each leg' },
          { name: 'Glute Bridges', sets: 3, reps: '15', rest: '45s', image: '', notes: 'Squeeze at top' },
          { name: 'Calf Raises', sets: 3, reps: '20', rest: '45s', image: '', notes: 'Full ROM' },
          { name: 'Plank', sets: 3, reps: '45s', rest: '45s', image: '', notes: 'Straight body' }
        ]
      }
    ]
  };

  return templates[goal] || templates.general_fitness;
}

function getMockMeal(mealType: string, dietPreference: string, calories: number) {
  const mealNames: Record<string, Record<string, string>> = {
    breakfast: {
      no_preference: 'Oatmeal with Berries & Almonds',
      vegetarian: 'Greek Yogurt Parfait',
      vegan: 'Overnight Oats with Chia',
      keto: 'Bacon & Eggs with Avocado',
      paleo: 'Sweet Potato Hash with Eggs'
    },
    lunch: {
      no_preference: 'Grilled Chicken Salad Bowl',
      vegetarian: 'Chickpea Buddha Bowl',
      vegan: 'Lentil Curry with Brown Rice',
      keto: 'Salmon Salad with Avocado',
      paleo: 'Grass-fed Burger & Sweet Potato'
    },
    dinner: {
      no_preference: 'Baked Salmon with Quinoa',
      vegetarian: 'Veggie Stir-Fry with Tofu',
      vegan: 'Black Bean Tacos',
      keto: 'Ribeye Steak with Cauliflower Mash',
      paleo: 'Grilled Chicken Thighs & Veggies'
    },
    snacks: {
      no_preference: 'Protein Shake & Fruit',
      vegetarian: 'Hummus with Veggies',
      vegan: 'Plant Protein Smoothie',
      keto: 'Cheese & Nuts Platter',
      paleo: 'Hard-Boiled Eggs & Berries'
    }
  };

  const meals: Record<string, Record<string, string>> = {
    breakfast: {
      no_preference: 'Scrambled eggs (3), whole grain toast (2 slices), avocado, mixed berries',
      vegetarian: 'Greek yogurt parfait with granola, honey, and fresh fruit',
      vegan: 'Oatmeal with almond butter, chia seeds, banana, and maple syrup',
      keto: 'Bacon, eggs, avocado, and sautéed spinach',
      paleo: 'Sweet potato hash with eggs, peppers, and grass-fed sausage'
    },
    lunch: {
      no_preference: 'Grilled chicken breast, quinoa, roasted vegetables, side salad',
      vegetarian: 'Chickpea Buddha bowl with quinoa, tahini dressing, and mixed vegetables',
      vegan: 'Lentil curry with brown rice and steamed broccoli',
      keto: 'Salmon salad with mixed greens, olive oil, nuts, and feta cheese',
      paleo: 'Grass-fed burger patty with sweet potato fries and green beans'
    },
    dinner: {
      no_preference: 'Baked salmon, brown rice, asparagus, and mixed vegetables',
      vegetarian: 'Vegetable stir-fry with tofu, brown rice, and sesame seeds',
      vegan: 'Black bean tacos with guacamole, salsa, and corn tortillas',
      keto: 'Ribeye steak with butter, cauliflower mash, and sautéed mushrooms',
      paleo: 'Grilled chicken thighs with roasted root vegetables and Brussels sprouts'
    },
    snacks: {
      no_preference: 'Protein shake, apple with peanut butter, handful of almonds',
      vegetarian: 'Hummus with carrot sticks, Greek yogurt, mixed nuts',
      vegan: 'Protein smoothie with plant-based protein, banana, spinach',
      keto: 'Cheese cubes, macadamia nuts, celery with cream cheese',
      paleo: 'Hard-boiled eggs, almond butter, fresh berries'
    }
  };

  const name = mealNames[mealType]?.[dietPreference] || mealNames[mealType]?.no_preference || 'Healthy Meal';
  const description = meals[mealType]?.[dietPreference] || meals[mealType]?.no_preference || '';

  // Calculate macros based on calories
  const proteinRatio = 0.3;
  const carbsRatio = 0.45;
  const fatsRatio = 0.25;

  return {
    name,
    description,
    calories,
    protein: Math.round((calories * proteinRatio) / 4), // 4 cal per gram of protein
    carbs: Math.round((calories * carbsRatio) / 4), // 4 cal per gram of carbs
    fats: Math.round((calories * fatsRatio) / 9), // 9 cal per gram of fat
    imageUrl: ''
  };
}

function getMockTips(goal: string): string[] {
  const generalTips = [
    'Stay hydrated - drink at least 8 glasses of water daily',
    'Get 7-9 hours of quality sleep for optimal recovery',
    'Warm up for 5-10 minutes before each workout',
    'Track your progress weekly to stay motivated',
    'Listen to your body and rest when needed'
  ];

  const goalSpecificTips: Record<string, string[]> = {
    muscle_gain: [
      ...generalTips,
      'Eat in a caloric surplus with 1g protein per lb bodyweight',
      'Focus on progressive overload - increase weight gradually',
      'Rest 48 hours between training the same muscle group'
    ],
    weight_loss: [
      ...generalTips,
      'Maintain a moderate caloric deficit (300-500 calories)',
      'Prioritize protein to preserve muscle mass',
      'Combine strength training with cardio for best results'
    ],
    general_fitness: [
      ...generalTips,
      'Aim for consistency over intensity',
      'Mix cardio and strength training throughout the week'
    ]
  };

  return goalSpecificTips[goal] || generalTips;
}

function getMockMotivation(): string {
  const motivations = [
    'Your body can stand almost anything. It\'s your mind you have to convince!',
    'The only bad workout is the one that didn\'t happen. Stay consistent!',
    'Success is the sum of small efforts repeated day in and day out.',
    'Don\'t wish for it, work for it. Your future self will thank you!',
    'The pain you feel today will be the strength you feel tomorrow.'
  ];

  return motivations[Math.floor(Math.random() * motivations.length)];
}
