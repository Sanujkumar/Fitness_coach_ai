# API Documentation

## Overview

The AI Fitness Coach API provides a single endpoint for generating personalized fitness plans using OpenAI's GPT-4 model.

## Authentication

No authentication required for local development. For production, consider implementing API key authentication.

## Base URL

```
http://localhost:3000/api
```

---

## Endpoints

### Generate Fitness Plan

Generates a personalized workout and diet plan based on user profile.

**Endpoint:** `POST /generatePlan`

**Content-Type:** `application/json`

**Request Body:**

```typescript
{
  name: string;              // User's full name (required)
  age: number;               // Age 15-100 (required)
  gender: 'male' | 'female' | 'other'; // (required)
  weight: number;            // Weight in kg, 30-300 (required)
  height: number;            // Height in cm, 120-250 (required)
  goal: string;              // Fitness goal (required)
  fitnessLevel: string;      // Experience level (required)
  workoutLocation: string;   // Training location (required)
  dietPreference: string;    // Dietary restrictions (required)
  workoutDaysPerWeek: number; // Days per week, 1-7 (required)
  workoutDuration: number;   // Minutes per session, 15-180 (required)

  // Optional fields
  sleepHours?: number;       // Hours of sleep, 4-12
  stressLevel?: string;      // Stress level
  waterIntake?: number;      // Glasses per day, 0-20
  injuries?: string;         // Any injuries or limitations
  medications?: string;      // Medical conditions
}
```

**Goal Options:**
- `weight_loss` - Lose weight and burn fat
- `muscle_gain` - Build muscle mass and size
- `general_fitness` - Improve overall health and fitness
- `strength` - Increase strength and power
- `endurance` - Boost cardiovascular endurance and stamina

**Fitness Level Options:**
- `beginner` - New to fitness training
- `intermediate` - Regular training for 6+ months
- `advanced` - Experienced athlete (2+ years)

**Workout Location Options:**
- `home` - Bodyweight and minimal equipment
- `gym` - Full gym access with machines and weights
- `outdoor` - Parks and outdoor spaces
- `hybrid` - Combination of gym and home/outdoor

**Diet Preference Options:**
- `no_preference` - No dietary restrictions
- `vegetarian` - Plant-based with eggs/dairy
- `vegan` - Fully plant-based
- `pescatarian` - Fish and plant-based
- `keto` - Low-carb, high-fat
- `paleo` - Whole foods, no processed items
- `halal` - Islamic dietary laws
- `gluten_free` - No gluten-containing foods

**Example Request:**

```json
{
  "name": "John Doe",
  "age": 28,
  "gender": "male",
  "weight": 75,
  "height": 180,
  "goal": "muscle_gain",
  "fitnessLevel": "intermediate",
  "workoutLocation": "gym",
  "dietPreference": "no_preference",
  "workoutDaysPerWeek": 4,
  "workoutDuration": 60,
  "sleepHours": 7,
  "stressLevel": "moderate",
  "waterIntake": 8,
  "injuries": "",
  "medications": ""
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "plan": {
    "workoutPlan": {
      "days": [
        {
          "day": "Day 1 - Chest & Triceps",
          "exercises": [
            {
              "name": "Barbell Bench Press",
              "sets": 4,
              "reps": "10-12",
              "rest": "60s",
              "note": "Keep your back flat and feet planted"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "12-15",
              "rest": "45s",
              "note": "Control the weight on the way down"
            },
            {
              "name": "Cable Flyes",
              "sets": 3,
              "reps": "15",
              "rest": "30s",
              "note": "Focus on the squeeze at the top"
            },
            {
              "name": "Tricep Dips",
              "sets": 3,
              "reps": "12-15",
              "rest": "45s",
              "note": "Keep elbows close to body"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 3,
              "reps": "12-15",
              "rest": "30s",
              "note": "Full range of motion"
            }
          ]
        },
        {
          "day": "Day 2 - Back & Biceps",
          "exercises": [...]
        }
      ]
    },
    "dietPlan": {
      "breakfast": "4 whole eggs scrambled with spinach and mushrooms, 2 slices whole grain toast with avocado, 1 cup Greek yogurt with mixed berries",
      "lunch": "Grilled chicken breast (200g) with quinoa (1 cup cooked), roasted vegetables (broccoli, carrots, bell peppers), side salad with olive oil dressing",
      "dinner": "Baked salmon (180g) with sweet potato (200g), steamed asparagus, brown rice (1 cup cooked)",
      "snacks": "Protein shake (30g whey), handful of almonds, apple with peanut butter, cottage cheese with cucumber",
      "calories": "2800 kcal",
      "macros": {
        "protein": "210g",
        "carbs": "280g",
        "fat": "90g"
      }
    },
    "tips": [
      "Stay hydrated - drink at least 8 glasses of water daily",
      "Warm up for 5-10 minutes before each workout",
      "Focus on progressive overload - gradually increase weight or reps",
      "Get 7-9 hours of quality sleep for recovery",
      "Track your progress weekly to stay motivated"
    ],
    "motivation": "Your body can stand almost anything. It's your mind you have to convince. Stay consistent and the results will follow!"
  },
  "generatedAt": "2025-12-21T10:30:00.000Z"
}
```

**Error Responses:**

**400 Bad Request** - Missing required fields
```json
{
  "error": "Missing required user profile fields"
}
```

**500 Internal Server Error** - API key not configured
```json
{
  "error": "OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file"
}
```

**500 Internal Server Error** - Generation failed
```json
{
  "error": "Failed to generate fitness plan",
  "details": "Error message from OpenAI API"
}
```

---

## Response Schema

### WorkoutDay
```typescript
{
  day: string;        // e.g., "Day 1 - Chest & Triceps"
  exercises: Exercise[];
}
```

### Exercise
```typescript
{
  name: string;       // Exercise name
  sets: number;       // Number of sets (1-10)
  reps: string;       // Rep range, e.g., "10-12" or "12"
  rest: string;       // Rest period, e.g., "60s", "90s"
  note: string;       // Form cues and tips
}
```

### DietPlan
```typescript
{
  breakfast: string;    // Detailed breakfast meal
  lunch: string;        // Detailed lunch meal
  dinner: string;       // Detailed dinner meal
  snacks: string;       // Snack options
  calories: string;     // Total daily calories, e.g., "2800 kcal"
  macros: {
    protein: string;    // Protein target, e.g., "210g"
    carbs: string;      // Carbs target, e.g., "280g"
    fat: string;        // Fat target, e.g., "90g"
  };
}
```

---

## AI Model Configuration

The API uses OpenAI's GPT-4-turbo model with the following configuration:

```typescript
{
  model: 'gpt-4-turbo-preview',
  temperature: 0.8,           // Balanced creativity
  max_tokens: 3000,           // Comprehensive responses
  response_format: { type: 'json_object' } // Strict JSON output
}
```

---

## Rate Limits

OpenAI API has the following default rate limits:
- **Free Tier:** 3 requests per minute
- **Tier 1:** 500 requests per minute
- **Tier 2+:** Higher limits based on usage

Consider implementing request caching and user rate limiting for production.

---

## Error Handling

The API includes comprehensive error handling:

1. **Input Validation** - Validates all required fields
2. **API Key Check** - Verifies OpenAI key is configured
3. **Response Validation** - Ensures AI output matches schema
4. **Graceful Degradation** - Returns error details to help debugging

---

## Testing

### Using cURL

```bash
curl -X POST http://localhost:3000/api/generatePlan \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "age": 25,
    "gender": "male",
    "weight": 70,
    "height": 175,
    "goal": "muscle_gain",
    "fitnessLevel": "beginner",
    "workoutLocation": "gym",
    "dietPreference": "no_preference",
    "workoutDaysPerWeek": 3,
    "workoutDuration": 45
  }'
```

### Using JavaScript Fetch

```javascript
const response = await fetch('/api/generatePlan', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Test User',
    age: 25,
    gender: 'male',
    weight: 70,
    height: 175,
    goal: 'muscle_gain',
    fitnessLevel: 'beginner',
    workoutLocation: 'gym',
    dietPreference: 'no_preference',
    workoutDaysPerWeek: 3,
    workoutDuration: 45,
  }),
});

const data = await response.json();
```

---

## Best Practices

1. **Cache Responses** - Store generated plans to avoid redundant API calls
2. **Handle Errors** - Always implement fallback logic
3. **Validate Input** - Check user data before sending to API
4. **Monitor Usage** - Track API costs and optimize prompts
5. **User Feedback** - Allow users to regenerate or modify plans

---

## Future Enhancements

- [ ] Streaming responses for real-time generation
- [ ] Alternative LLM support (Gemini, Claude)
- [ ] Plan refinement endpoint
- [ ] Exercise image generation integration
- [ ] Multi-language support
- [ ] Progress tracking integration
