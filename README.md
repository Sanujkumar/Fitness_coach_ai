# 🏋️ AI Fitness Coach

<div align="center">

![AI Fitness Coach](https://img.shields.io/badge/AI-Fitness%20Coach-blue?style=for-the-badge&logo=dumbbell)
![Next.js](https://img.shields.io/badge/Next.js-16.1.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Transform Your Fitness Journey with AI-Powered Personalization**

[Live Demo](https://ai-fitness-coach.vercel.app) · [Report Bug](https://github.com/grafenx07/ai-fitness-coach/issues) · [Request Feature](https://github.com/grafenx07/ai-fitness-coach/issues)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 About

**AI Fitness Coach** is an intelligent fitness companion that leverages cutting-edge AI technology to create personalized workout routines and nutrition plans tailored to your unique goals, fitness level, and lifestyle.

### Why AI Fitness Coach?

- 🎯 **Scientifically Accurate**: Uses the Mifflin-St Jeor BMR formula for precise calorie calculations
- 🤖 **AI-Powered**: Powered by OpenAI's GPT-4o-mini for intelligent plan generation
- 🏥 **Health-Conscious**: Considers medical conditions, injuries, sleep patterns, and stress levels
- 🎧 **Voice Guidance**: Built-in text-to-speech for hands-free workout sessions
- 🖼️ **Visual AI**: Free AI-generated images for exercises and meals via Pollinations.ai
- 📊 **Progress Tracking**: Save plans, export to PDF, and monitor your journey
- 🌙 **Dark Mode**: Beautiful UI with full dark mode support

---

## 🚀 Getting Started## ✨ Features

### 🎨 Modern UI/UX
- Stunning glassmorphism design with animated gradients
- Smooth Framer Motion animations throughout
- Fully responsive across all devices
- Professional dark/light mode toggle
- Interactive hover effects and transitions

### 🧠 AI-Powered Planning
- **Smart Questionnaire**: 5-step comprehensive profile building
- **Personalized Workouts**: Customized exercises based on:
  - Fitness level (Beginner/Intermediate/Advanced)
  - Goals (Weight Loss/Muscle Gain/Endurance/General Fitness)
  - Location preference (Home/Gym/Outdoor/Hybrid)
  - Available time and frequency
- **Nutrition Plans**: Tailored meal plans with:
  - Precise macro calculations (Protein: 2g/kg, Fats: 25%, Carbs: remainder)
  - Dietary preferences (Vegetarian/Vegan/Keto/Paleo/Mediterranean)
  - Meal-specific recommendations with calorie breakdowns

### 🔊 Audio Features
- **Text-to-Speech**: Three-tier fallback system
  1. ElevenLabs API (premium quality)
  2. OpenAI TTS (high quality)
  3. Browser Web Speech API (free fallback)
- **Workout Audio**: Play entire workout plan with voice guidance
- **Diet Audio**: Listen to your nutrition plan hands-free

### 🖼️ AI Image Generation
- **Free & Unlimited**: Powered by Pollinations.ai
- **Smart Prompts**: Context-aware image generation
  - Gym photography for exercises
  - Food photography for meals
- **Seed-based Consistency**: Reproducible results
- **1024x1024 HD Images**: Professional quality visuals

### 📄 Export & Storage
- **PDF Export**: Generate professional fitness plan PDFs
- **Local Storage**: Save unlimited plans to browser
- **Plan Management**: View, delete, and organize saved plans

### 🏥 Health & Safety
- Medical condition considerations
- Injury accommodations
- Medication tracking
- Sleep pattern analysis
- Stress level assessment
- Water intake monitoring

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 16.1.0](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript 5.0+](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: React Hook Form + Zod validation

### Backend & AI
- **AI Model**: OpenAI GPT-4o-mini
- **TTS**: ElevenLabs / OpenAI TTS / Web Speech API
- **Image Generation**: Pollinations.ai (Free Flux model)
- **API Routes**: Next.js API Routes

### Additional Libraries
- **PDF Generation**: jsPDF + html2canvas
- **Icons**: Lucide React
- **State Management**: React Context API

---

## 🚀 Getting Started

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager
- OpenAI API key (required)
- ElevenLabs API key (optional, for premium TTS)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/grafenx07/ai-fitness-coach.git
cd ai-fitness-coach
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Add your API keys to `.env.local`**
```env
# Required
OPENAI_API_KEY=your_openai_api_key_here

# Optional
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

5. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI Configuration (Required)
OPENAI_API_KEY=sk-...

# ElevenLabs Configuration (Optional - for premium TTS)
ELEVENLABS_API_KEY=...

# Image Generation (No API key needed - using free Pollinations.ai)
# Pollinations.ai provides free, unlimited AI image generation
```

### Getting API Keys

#### OpenAI (Required)
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Go to API Keys section
4. Create a new secret key
5. **Important**: Add billing details (pay-as-you-go)

#### ElevenLabs (Optional)
1. Visit [ElevenLabs](https://elevenlabs.io/)
2. Sign up for an account
3. Navigate to Profile → API Keys
4. Generate a new API key
5. Free tier includes 10,000 characters/month

**Note**: If ElevenLabs is not configured, the app will automatically fall back to OpenAI TTS, and then to the browser's built-in speech synthesis.

---

## 📖 Usage

### 1. Create Your Profile
- Navigate to the home page
- Click "Start Your Journey"
- Complete the 5-step questionnaire:
  - **Step 1**: Personal Information (Name, Age, Gender)
  - **Step 2**: Physical Stats (Height, Weight)
  - **Step 3**: Fitness Goals & Level
  - **Step 4**: Workout & Diet Preferences
  - **Step 5**: Lifestyle & Medical Info (Optional)

### 2. Generate Your Plan
- Click "Generate Plan" on the final step
- Wait 15-25 seconds for AI processing
- Your personalized plan will be displayed

### 3. Interact with Your Plan
- **View Workouts**: Browse day-by-day exercise routines
- **Check Nutrition**: See detailed meal plans with macros
- **Listen**: Use TTS buttons to hear your plan
- **Visualize**: Click any exercise/meal to generate AI images
- **Export**: Download your plan as a PDF
- **Save**: Store plans locally for future reference

### 4. Manage Saved Plans
- Access "View Saved Plans" from the home page
- View all your saved fitness plans
- Delete old plans as needed

---

## 🔌 API Documentation

### POST `/api/generatePlan`

Generates a personalized fitness plan using AI.

**Request Body:**
```typescript
{
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number; // kg
  height: number; // cm
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goal: 'weight_loss' | 'muscle_gain' | 'general_fitness' | 'strength' | 'endurance';
  workoutLocation: 'home' | 'gym' | 'outdoor' | 'hybrid';
  dietPreference: 'no_preference' | 'vegetarian' | 'vegan' | 'keto' | 'paleo' | 'mediterranean';
  workoutDaysPerWeek: number;
  workoutDuration: number; // minutes
  sleepHours?: number;
  stressLevel?: 'low' | 'moderate' | 'high';
  injuries?: string;
  medications?: string;
  waterIntake?: number;
}
```

**Response:**
```typescript
{
  success: true;
  plan: {
    workoutPlan: {
      days: Array<{
        day: string;
        exercises: Array<{
          name: string;
          sets: number;
          reps: string;
          rest: string;
          notes: string;
        }>;
      }>;
    };
    dietPlan: {
      calories: string;
      macros: {
        protein: string;
        carbs: string;
        fat: string;
      };
      breakfast: { name: string; description: string; calories: string; };
      lunch: { name: string; description: string; calories: string; };
      dinner: { name: string; description: string; calories: string; };
      snacks: { name: string; description: string; calories: string; };
    };
    tips: string[];
    motivation: string;
  };
}
```

### POST `/api/tts`

Converts text to speech with three-tier fallback.

**Request Body:**
```typescript
{
  text: string;
  section?: 'workout' | 'diet' | 'general';
}
```

**Response:** Audio stream (audio/mpeg)

### POST `/api/generateImage`

Generates AI images using Pollinations.ai.

**Request Body:**
```typescript
{
  prompt: string;
  type: 'exercise' | 'meal';
}
```

**Response:**
```typescript
{
  imageUrl: string;
}
```

---

## 📁 Project Structure

```
ai-fitness-coach/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generateImage/
│   │   │   │   └── route.ts          # AI image generation
│   │   │   ├── generatePlan/
│   │   │   │   └── route.ts          # Fitness plan generation
│   │   │   └── tts/
│   │   │       └── route.ts          # Text-to-speech
│   │   ├── form/
│   │   │   └── page.tsx              # Multi-step form
│   │   ├── plan/
│   │   │   └── page.tsx              # Plan dashboard
│   │   ├── saved-plans/
│   │   │   └── page.tsx              # Saved plans library
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Landing page
│   ├── components/
│   │   └── ui/                       # Shadcn UI components
│   ├── contexts/
│   │   └── FitnessPlanContext.tsx    # Global state
│   ├── hooks/
│   │   ├── useDarkMode.ts            # Dark mode hook
│   │   └── useTextToSpeech.ts        # TTS hook
│   ├── types/
│   │   └── index.ts                  # TypeScript types
│   └── utils/
│       ├── localStorage.ts           # Storage utilities
│       ├── mockPlanGenerator.ts      # Fallback data
│       ├── pdfExport.ts              # PDF generation
│       └── tts.ts                    # TTS utilities
├── public/                           # Static assets
├── .env.local                        # Environment variables
├── .gitignore
├── FREE_SERVICES.md                  # Free API alternatives guide
├── next.config.ts                    # Next.js configuration
├── package.json
├── README.md
├── tailwind.config.ts                # Tailwind configuration
└── tsconfig.json                     # TypeScript configuration
```

---

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions you make are **greatly appreciated**.

### How to Contribute

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) - GPT-4o-mini API
- [Pollinations.ai](https://pollinations.ai/) - Free AI image generation
- [ElevenLabs](https://elevenlabs.io/) - Premium text-to-speech
- [Shadcn UI](https://ui.shadcn.com/) - Beautiful UI components
- [Framer Motion](https://www.framer.com/motion/) - Smooth animations
- [Vercel](https://vercel.com/) - Deployment platform

---

## 📧 Contact

**Developer**: grafenx07

**Project Link**: [https://github.com/grafenx07/ai-fitness-coach](https://github.com/grafenx07/ai-fitness-coach)

**Email**: contact@aifitnesscoach.com

---

<div align="center">

### ⭐ Star this repository if you found it helpful!

**Made with ❤️ and AI**

</div>