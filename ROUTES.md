# Routes Documentation

## Application Routes

### 1. `/` - Landing Page (Home)
**File:** `src/app/page.tsx`

**Features:**
- Hero section with gradient background
- AI-powered personalization badge
- Call-to-action buttons
- Feature showcase cards (3 features)
- Dark mode toggle in header
- Responsive design for mobile/desktop
- Framer Motion animations

**Components Used:**
- Button (Shadcn UI)
- Dumbbell, Moon, Sun, Sparkles icons (Lucide)
- useDarkMode hook

**Navigation:**
- "Create Your Plan" → `/form`
- "View Saved Plans" → `/saved-plans`

---

### 2. `/form` - Multi-Step Fitness Form
**File:** `src/app/form/page.tsx`

**Features:**
- **4-Step Form with Progress Tracking:**
  - Step 1: Basic Information (age, gender, weight, height)
  - Step 2: Fitness Goals (fitness level, primary goal)
  - Step 3: Workout Preferences (days per week, duration)
  - Step 4: Dietary & Health Info (diet preferences, health conditions)

- **Form Validation:**
  - Zod schema validation
  - React Hook Form integration
  - Field-level error messages
  - Step-by-step validation

- **UI/UX:**
  - Progress bar showing completion percentage
  - Smooth step transitions with Framer Motion
  - Responsive grid layout
  - Loading state during plan generation

**Components Used:**
- Card, Input, Label, Select, Textarea, Progress, Button (Shadcn UI)
- React Hook Form + Zod validation
- FitnessPlanContext for state management

**Data Collected:**
```typescript
{
  age: number (15-100)
  gender: 'male' | 'female' | 'other'
  weight: number (30-300 kg)
  height: number (120-250 cm)
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced'
  goal: 'weight_loss' | 'muscle_gain' | 'general_fitness' | 'strength' | 'endurance'
  dietaryPreferences: string
  healthConditions: string (optional)
  workoutDaysPerWeek: number (1-7)
  workoutDuration: number (15-180 minutes)
}
```

**Navigation:**
- "Generate Plan" button → `/plan` (with generated AI plan)
- Previous/Next buttons for step navigation

---

### 3. `/plan` - AI-Generated Plan Dashboard
**File:** `src/app/plan/page.tsx`

**Features:**
- **Profile Summary Card:**
  - Displays user age, goal, fitness level, workout frequency

- **Tabbed Interface:**
  - Workout Plan tab
  - Diet Plan tab

- **Workout Plan Display:**
  - Day-by-day workout schedule
  - Exercise cards with:
    - Exercise name, sets × reps
    - Instructions
    - Rest duration
  - Text-to-Speech playback for each day
  - Audio controls (Play/Pause)

- **Diet Plan Display:**
  - Daily meal breakdown (Breakfast, Lunch, Dinner, Snacks)
  - Nutritional information (calories, protein, carbs, fats)
  - Total daily calories
  - Text-to-Speech for meal descriptions

- **Action Buttons:**
  - Save Plan (to localStorage)
  - Export PDF (detailed plan document)
  - Home navigation

**Components Used:**
- Card, Tabs, Button, Progress (Shadcn UI)
- useTextToSpeech hook
- useFitnessPlan context
- PDF export utilities

**AI Plan Generation:**
Currently uses mock data generator. In production, this would call:
```typescript
// API endpoint: /api/generate-plan
POST /api/generate-plan
Body: UserProfile
Response: FitnessPlan
```

---

### 4. `/saved-plans` - Saved Plans Library
**File:** `src/app/saved-plans/page.tsx`

**Features:**
- **Plans Grid View:**
  - Card-based layout for each saved plan
  - Plan metadata (creation date, goal, level)
  - Quick stats (workout days, diet days)

- **Actions:**
  - View plan → redirects to `/plan` with selected plan
  - Delete plan (with confirmation)

- **Empty State:**
  - Friendly message when no plans exist
  - CTA to create first plan

- **Summary Dashboard:**
  - Total plans count
  - Total workout days across all plans
  - Total diet days
  - Latest plan date

**Components Used:**
- Card, Button (Shadcn UI)
- localStorage utilities
- useFitnessPlan context

**LocalStorage Structure:**
```typescript
localStorage.getItem('fitness-plans')
// Returns: FitnessPlan[]
```

---

## Route Flow

```
┌─────────────┐
│   / (Home)  │
└──────┬──────┘
       │
       ├──────────────────────┐
       │                      │
       ▼                      ▼
┌──────────────┐      ┌────────────────┐
│ /form        │      │ /saved-plans   │
│ (Multi-step) │      │ (Library)      │
└──────┬───────┘      └───────┬────────┘
       │                      │
       │ Submit Form          │ View Plan
       │                      │
       └──────┬───────────────┘
              ▼
       ┌─────────────┐
       │ /plan       │
       │ (Dashboard) │
       └──────┬──────┘
              │
              │ Save Plan
              ▼
       (localStorage)
```

## Responsive Design

All routes are fully responsive:
- **Mobile:** Single column layout, stacked elements
- **Tablet:** 2-column grids where applicable
- **Desktop:** Full 3-column grids, wider containers

## Dark Mode Support

All pages support dark mode via:
- `useDarkMode()` hook
- Tailwind dark: variants
- Toggle in header (Home page)
- Persists in localStorage

## Animations

Framer Motion used throughout:
- Page entry animations
- Step transitions
- Card hover effects
- Loading states

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Form validation messages
- Focus management
