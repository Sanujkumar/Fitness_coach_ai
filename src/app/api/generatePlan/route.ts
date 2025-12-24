import { NextRequest, NextResponse } from "next/server";
import { OpenRouter } from "@openrouter/sdk";

const openRouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY!,
  //@ts-ignore
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "AI Fitness Coach",
  },
});


interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  note: string;
}

interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

interface DietPlan {
  breakfast: any;
  lunch: any;
  dinner: any;
  snacks: any;
  calories: string;
  macros: {
    protein: string;
    carbs: string;
    fat: string;
  };
}

interface FitnessPlanResponse {
  workoutPlan: {
    days: WorkoutDay[];
  };
  dietPlan: DietPlan;
  tips: string[];
  motivation: string;
}


function extractJSON(text: string): string {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("AI response does not contain valid JSON");
  }
  return match[0];
}

function calculateTargetCalories(userProfile: any) {
  let bmr: number;

  if (userProfile.gender === "male") {
    bmr =
      10 * userProfile.weight +
      6.25 * userProfile.height -
      5 * userProfile.age +
      5;
  } else {
    bmr =
      10 * userProfile.weight +
      6.25 * userProfile.height -
      5 * userProfile.age -
      161;
  }

  const activityMultipliers: Record<number, number> = {
    1: 1.2,
    2: 1.375,
    3: 1.55,
    4: 1.725,
    5: 1.725,
    6: 1.9,
    7: 1.9,
  };

  const activity =
    activityMultipliers[userProfile.workoutDaysPerWeek] || 1.55;

  const tdee = Math.round(bmr * activity);

  let target = tdee;
  if (userProfile.goal === "weight_loss") target -= 500;
  if (userProfile.goal === "muscle_gain") target += 300;

  const protein = Math.round(userProfile.weight * 2);
  const fat = Math.round((target * 0.25) / 9);
  const carbs = Math.round((target - protein * 4 - fat * 9) / 4);

  return { target, protein, carbs, fat };
}

function buildFitnessPrompt(userProfile: any): string {
  const calories = calculateTargetCalories(userProfile);

  return `
You must respond with JSON EXACTLY matching this schema:

{
  "workoutPlan": {
    "days": [
      {
        "day": "Monday",
        "exercises": [
          {
            "name": "Exercise name",
            "sets": 3,
            "reps": "10-12",
            "rest": "60s",
            "note": "Form tip"
          }
        ]
      }
    ]
  },
  "dietPlan": {
    "breakfast": [],
    "lunch": [],
    "dinner": [],
    "snacks": [],
    "calories": "${calories.target}",
    "macros": {
      "protein": "${calories.protein}g",
      "carbs": "${calories.carbs}g",
      "fat": "${calories.fat}g"
    }
  },
  "tips": ["tip1", "tip2"],
  "motivation": "short motivation text"
}

User:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Gender: ${userProfile.gender}
- Weight: ${userProfile.weight}
- Height: ${userProfile.height}
- Goal: ${userProfile.goal}
- Workout days/week: ${userProfile.workoutDaysPerWeek}
- Duration: ${userProfile.workoutDuration} minutes

Rules:
- Output ONLY JSON
- Do not rename keys
- Do not omit any field
`;
}


export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY not configured" },
        { status: 500 }
      );
    }

    const userProfile = await request.json();

    if (!userProfile?.name || !userProfile?.age || !userProfile?.goal) {
      return NextResponse.json(
        { error: "Missing required user profile fields" },
        { status: 400 }
      );
    }

    const prompt = buildFitnessPrompt(userProfile);

    const completion = await openRouter.chat.send({
      model: "openai/gpt-4o-mini-2024-07-18", 
      //@ts-ignore
      max_tokens: 1200, // ✅ prevents ECONNRESET
      messages: [
        {
          role: "system",
          content: `
You are a fitness planning API.
Respond with VALID JSON ONLY.
Do not use markdown.
Do not wrap in \`\`\`.
`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const aiResponse = completion.choices?.[0]?.message?.content;

    if (!aiResponse) {
      throw new Error("Empty AI response");
    }

    //@ts-ignore
    const cleanJSON = extractJSON(aiResponse);
    const fitnessPlan: FitnessPlanResponse = JSON.parse(cleanJSON);

    if (
      !fitnessPlan.workoutPlan?.days ||
      !Array.isArray(fitnessPlan.workoutPlan.days) ||
      !fitnessPlan.dietPlan
    ) {
      console.error("RAW AI RESPONSE:", fitnessPlan);
      throw new Error("Invalid fitness plan structure");
    }

    return NextResponse.json({
      success: true,
      plan: fitnessPlan,
      generatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error generating fitness plan:", error);

    return NextResponse.json(
      {
        error: "Failed to generate fitness plan",
        details: error.message,
      },
      { status: 500 }
    );
  }
}


export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
    