'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, ArrowRight, Dumbbell, Sparkles, User, Activity, Target, MapPin, Heart, CheckCircle2 } from 'lucide-react';
import { useFitnessPlan } from '@/contexts/FitnessPlanContext';
import { UserProfile, FitnessPlan } from '@/types';
import { generateMockPlan } from '@/utils/mockPlanGenerator';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  age: z.number().min(15, 'Age must be at least 15').max(100, 'Age must be less than 100'),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be less than 300kg'),
  height: z.number().min(120, 'Height must be at least 120cm').max(250, 'Height must be less than 250cm'),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goal: z.enum(['weight_loss', 'muscle_gain', 'general_fitness', 'strength', 'endurance']),
  workoutLocation: z.enum(['home', 'gym', 'outdoor', 'hybrid']),
  dietPreference: z.enum(['no_preference', 'vegetarian', 'vegan', 'keto', 'paleo', 'mediterranean']),
  workoutDaysPerWeek: z.number().min(1).max(7),
  workoutDuration: z.number().min(15).max(180),
  sleepHours: z.number().min(4).max(12).optional(),
  stressLevel: z.enum(['low', 'moderate', 'high']).optional(),
  injuries: z.string().optional(),
  medications: z.string().optional(),
  waterIntake: z.number().min(1).max(10).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function FormPage() {
  const router = useRouter();
  const { setUserProfile, setCurrentPlan } = useFitnessPlan();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);
  const totalSteps = 5;

  const { register, handleSubmit, formState: { errors }, setValue, watch, trigger } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      age: 25,
      gender: 'male',
      weight: 70,
      height: 170,
      fitnessLevel: 'beginner',
      goal: 'general_fitness',
      workoutLocation: 'gym',
      dietPreference: 'no_preference',
      workoutDaysPerWeek: 3,
      workoutDuration: 45,
      sleepHours: 7,
      stressLevel: 'moderate',
      injuries: '',
      medications: '',
      waterIntake: 8,
    }
  });

  const watchedValues = watch();

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isValid = await trigger(fieldsToValidate as any);

    if (isValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getFieldsForStep = (step: number): (keyof FormData)[] => {
    switch (step) {
      case 1:
        return ['name', 'age', 'gender'];
      case 2:
        return ['height', 'weight'];
      case 3:
        return ['goal', 'fitnessLevel'];
      case 4:
        return ['workoutLocation', 'dietPreference'];
      case 5:
        return ['sleepHours', 'stressLevel', 'injuries', 'medications', 'waterIntake'];
      default:
        return [];
    }
  };

  const onSubmit = async (data: FormData) => {
    // Only allow submission if explicitly triggered by button click
    if (!canSubmit) {
      return;
    }
    setCanSubmit(false);
    setIsLoading(true);

    const userProfile: UserProfile = {
      name: data.name,
      age: data.age,
      gender: data.gender,
      weight: data.weight,
      height: data.height,
      fitnessLevel: data.fitnessLevel,
      goal: data.goal,
      workoutLocation: data.workoutLocation,
      dietPreference: data.dietPreference,
      workoutDaysPerWeek: data.workoutDaysPerWeek,
      workoutDuration: data.workoutDuration,
      sleepHours: data.sleepHours,
      stressLevel: data.stressLevel,
      injuries: data.injuries,
      medications: data.medications,
      waterIntake: data.waterIntake,
    };

    setUserProfile(userProfile);
    setIsGenerating(true);

    try {
      // Call the AI API to generate a personalized plan
      const response = await fetch('/api/generatePlan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userProfile),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate plan');
      }

      if (result.success && result.plan) {
        // Convert AI response to our FitnessPlan format
        const totalCalories = parseInt(result.plan.dietPlan.calories) || 2000;

        const aiPlan: FitnessPlan = {
          id: `plan-${Date.now()}`,
          userProfile,
          workoutPlan: result.plan.workoutPlan.days.map((day: any) => ({
            day: day.day,
            exercises: day.exercises.map((ex: any) => ({
              name: ex.name,
              sets: ex.sets,
              reps: ex.reps,
              instructions: ex.note || '',
              imageUrl: ''
            })),
          })),
          dietPlan: [{
            day: 'Daily',
            meals: {
              breakfast: {
                name: result.plan.dietPlan.breakfast?.name || 'Breakfast',
                description: result.plan.dietPlan.breakfast?.description || result.plan.dietPlan.breakfast,
                calories: parseInt(result.plan.dietPlan.breakfast?.calories) || Math.round(totalCalories * 0.25),
                protein: Math.round(parseInt(result.plan.dietPlan.macros.protein) / 4),
                carbs: Math.round(parseInt(result.plan.dietPlan.macros.carbs) / 4),
                fats: Math.round(parseInt(result.plan.dietPlan.macros.fat) / 4),
                imageUrl: ''
              },
              lunch: {
                name: result.plan.dietPlan.lunch?.name || 'Lunch',
                description: result.plan.dietPlan.lunch?.description || result.plan.dietPlan.lunch,
                calories: parseInt(result.plan.dietPlan.lunch?.calories) || Math.round(totalCalories * 0.30),
                protein: Math.round(parseInt(result.plan.dietPlan.macros.protein) / 3.5),
                carbs: Math.round(parseInt(result.plan.dietPlan.macros.carbs) / 3.5),
                fats: Math.round(parseInt(result.plan.dietPlan.macros.fat) / 3.5),
                imageUrl: ''
              },
              dinner: {
                name: result.plan.dietPlan.dinner?.name || 'Dinner',
                description: result.plan.dietPlan.dinner?.description || result.plan.dietPlan.dinner,
                calories: parseInt(result.plan.dietPlan.dinner?.calories) || Math.round(totalCalories * 0.35),
                protein: Math.round(parseInt(result.plan.dietPlan.macros.protein) / 3),
                carbs: Math.round(parseInt(result.plan.dietPlan.macros.carbs) / 3),
                fats: Math.round(parseInt(result.plan.dietPlan.macros.fat) / 3),
                imageUrl: ''
              },
              snacks: [{
                name: result.plan.dietPlan.snacks?.name || 'Snacks',
                description: result.plan.dietPlan.snacks?.description || result.plan.dietPlan.snacks,
                calories: parseInt(result.plan.dietPlan.snacks?.calories) || Math.round(totalCalories * 0.10),
                protein: Math.round(parseInt(result.plan.dietPlan.macros.protein) / 10),
                carbs: Math.round(parseInt(result.plan.dietPlan.macros.carbs) / 10),
                fats: Math.round(parseInt(result.plan.dietPlan.macros.fat) / 10),
                imageUrl: ''
              }]
            },
            totalCalories
          }],
          tips: result.plan.tips,
          motivation: result.plan.motivation,
          createdAt: new Date().toISOString(),
        };

        setCurrentPlan(aiPlan);
        router.push('/plan');
      } else {
        throw new Error('Invalid response from AI');
      }
    } catch (error: any) {
      console.error('Error generating plan:', error);
      alert(error.message || 'Failed to generate your fitness plan. Please try again.');

      // Fallback to mock plan if API fails
      const mockPlan = generateMockPlan(userProfile);
      setCurrentPlan(mockPlan);
      router.push('/plan');
    } finally {
      setIsLoading(false);
      setIsGenerating(false);
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dumbbell className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Create Your Fitness Plan
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Tell us about yourself to get a personalized workout and diet plan
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm text-gray-600 dark:text-gray-400">
            <span>Step {currentStep} of {totalSteps}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Indicators */}
        <div className="flex justify-between mb-8 relative">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex flex-col items-center relative z-10">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: currentStep >= step ? '#2563eb' : '#e5e7eb',
                  scale: currentStep === step ? 1.1 : 1,
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step ? 'text-white' : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {currentStep > step ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  step
                )}
              </motion.div>
              <span className="text-xs mt-2 text-gray-600 dark:text-gray-400 text-center hidden md:block">
                {step === 1 && 'Personal'}
                {step === 2 && 'Body'}
                {step === 3 && 'Goals'}
                {step === 4 && 'Preferences'}
                {step === 5 && 'Lifestyle'}
              </span>
            </div>
          ))}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 -z-0" />
          <motion.div
            className="absolute top-5 left-0 h-0.5 bg-blue-600 -z-0"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep - 1) / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Form Card */}
        <Card className="shadow-xl border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              {currentStep === 1 && <User className="w-6 h-6 text-blue-600" />}
              {currentStep === 2 && <Activity className="w-6 h-6 text-blue-600" />}
              {currentStep === 3 && <Target className="w-6 h-6 text-blue-600" />}
              {currentStep === 4 && <MapPin className="w-6 h-6 text-blue-600" />}
              {currentStep === 5 && <Heart className="w-6 h-6 text-blue-600" />}
              <CardTitle className="text-2xl">
                {currentStep === 1 && "Personal Information"}
                {currentStep === 2 && "Physical Metrics"}
                {currentStep === 3 && "Fitness Goals"}
                {currentStep === 4 && "Workout & Diet Preferences"}
                {currentStep === 5 && "Lifestyle & Medical"}
              </CardTitle>
            </div>
            <CardDescription>
              {currentStep === 1 && "Let's start with your name and basic details"}
              {currentStep === 2 && "Tell us about your body measurements"}
              {currentStep === 3 && "What do you want to achieve?"}
              {currentStep === 4 && "Where do you prefer to work out and what do you eat?"}
              {currentStep === 5 && "Optional: Help us personalize your plan better"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} onKeyDown={(e) => {
              // Prevent form submission on Enter key press in input fields and textareas
              if (e.key === 'Enter' && (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
                e.preventDefault();
              }
            }}>
              <AnimatePresence mode="wait">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        {...register('name')}
                        className={errors.name ? 'border-red-500' : ''}
                      />
                      {errors.name && (
                        <p className="text-sm text-red-500">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="age">Age *</Label>
                        <Input
                          id="age"
                          type="number"
                          placeholder="25"
                          {...register('age', { valueAsNumber: true })}
                          className={errors.age ? 'border-red-500' : ''}
                        />
                        {errors.age && (
                          <p className="text-sm text-red-500">{errors.age.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select
                          value={watchedValues.gender}
                          onValueChange={(value) => setValue('gender', value as any)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other / Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Physical Metrics */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="height">Height (cm) *</Label>
                        <Input
                          id="height"
                          type="number"
                          placeholder="170"
                          {...register('height', { valueAsNumber: true })}
                          className={errors.height ? 'border-red-500' : ''}
                        />
                        {errors.height && (
                          <p className="text-sm text-red-500">{errors.height.message}</p>
                        )}
                        <p className="text-xs text-gray-500">Enter your height in centimeters</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight (kg) *</Label>
                        <Input
                          id="weight"
                          type="number"
                          placeholder="70"
                          {...register('weight', { valueAsNumber: true })}
                          className={errors.weight ? 'border-red-500' : ''}
                        />
                        {errors.weight && (
                          <p className="text-sm text-red-500">{errors.weight.message}</p>
                        )}
                        <p className="text-xs text-gray-500">Enter your current weight in kilograms</p>
                      </div>

                      {watchedValues.height > 0 && watchedValues.weight > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                        >
                          <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                            Your BMI: {(watchedValues.weight / Math.pow(watchedValues.height / 100, 2)).toFixed(1)}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Fitness Goals */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="goal">Primary Fitness Goal *</Label>
                      <Select
                        value={watchedValues.goal}
                        onValueChange={(value) => setValue('goal', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="What do you want to achieve?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weight_loss">💪 Weight Loss - Burn fat and slim down</SelectItem>
                          <SelectItem value="muscle_gain">🏋️ Muscle Gain - Build mass and size</SelectItem>
                          <SelectItem value="general_fitness">🎯 General Fitness - Stay healthy</SelectItem>
                          <SelectItem value="strength">💥 Build Strength - Increase power</SelectItem>
                          <SelectItem value="endurance">🏃 Improve Endurance - Boost stamina</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fitnessLevel">Current Experience Level *</Label>
                      <Select
                        value={watchedValues.fitnessLevel}
                        onValueChange={(value) => setValue('fitnessLevel', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="How experienced are you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">🌱 Beginner - New to fitness</SelectItem>
                          <SelectItem value="intermediate">📈 Intermediate - Regular workouts</SelectItem>
                          <SelectItem value="advanced">🔥 Advanced - Very experienced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Workout Days Per Week: {watchedValues.workoutDaysPerWeek} days</Label>
                      <Slider
                        value={[watchedValues.workoutDaysPerWeek]}
                        onValueChange={(value) => setValue('workoutDaysPerWeek', value[0])}
                        min={1}
                        max={7}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>1 day</span>
                        <span>7 days</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Workout Duration: {watchedValues.workoutDuration} minutes</Label>
                      <Slider
                        value={[watchedValues.workoutDuration]}
                        onValueChange={(value) => setValue('workoutDuration', value[0])}
                        min={15}
                        max={180}
                        step={15}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>15 min</span>
                        <span>180 min</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Workout & Diet Preferences */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="workoutLocation">Where do you prefer to work out? *</Label>
                      <Select
                        value={watchedValues.workoutLocation}
                        onValueChange={(value) => setValue('workoutLocation', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose your workout location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="home">🏠 Home - Bodyweight & minimal equipment</SelectItem>
                          <SelectItem value="gym">🏋️ Gym - Full equipment access</SelectItem>
                          <SelectItem value="outdoor">🌳 Outdoor - Parks & running trails</SelectItem>
                          <SelectItem value="hybrid">🔄 Hybrid - Mix of locations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dietPreference">Dietary Preference *</Label>
                      <Select
                        value={watchedValues.dietPreference}
                        onValueChange={(value) => setValue('dietPreference', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="What's your eating style?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no_preference">🍽️ No Preference - I eat everything</SelectItem>
                          <SelectItem value="vegetarian">🥗 Vegetarian - No meat</SelectItem>
                          <SelectItem value="vegan">🌱 Vegan - Plant-based only</SelectItem>
                          <SelectItem value="keto">🥑 Keto - Low carb, high fat</SelectItem>
                          <SelectItem value="paleo">🥩 Paleo - Whole foods, no processed</SelectItem>
                          <SelectItem value="mediterranean">🫒 Mediterranean - Balanced & healthy</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Lifestyle & Medical (Optional) */}
                {currentStep === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-4">
                      <p className="text-sm text-blue-900 dark:text-blue-100">
                        ℹ️ This step is optional but helps us create a more personalized plan
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Label>Average Sleep Hours: {watchedValues.sleepHours || 7} hours</Label>
                      <Slider
                        value={[watchedValues.sleepHours || 7]}
                        onValueChange={(value) => setValue('sleepHours', value[0])}
                        min={4}
                        max={12}
                        step={0.5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>4 hours</span>
                        <span>12 hours</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="stressLevel">Stress Level</Label>
                      <Select
                        value={watchedValues.stressLevel || 'moderate'}
                        onValueChange={(value) => setValue('stressLevel', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="How stressed are you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">😌 Low - Life is calm</SelectItem>
                          <SelectItem value="moderate">😐 Moderate - Normal stress</SelectItem>
                          <SelectItem value="high">😰 High - Very stressed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Daily Water Intake: {watchedValues.waterIntake || 8} glasses</Label>
                      <Slider
                        value={[watchedValues.waterIntake || 8]}
                        onValueChange={(value) => setValue('waterIntake', value[0])}
                        min={1}
                        max={15}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>1 glass</span>
                        <span>15 glasses</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="injuries">Current Injuries or Limitations</Label>
                      <Textarea
                        id="injuries"
                        placeholder="E.g., knee pain, lower back issues, shoulder injury..."
                        {...register('injuries')}
                        className="min-h-[80px]"
                      />
                      <p className="text-xs text-gray-500">Help us avoid exercises that might cause discomfort</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="medications">Medications or Medical Conditions</Label>
                      <Textarea
                        id="medications"
                        placeholder="E.g., blood pressure medication, diabetes, asthma..."
                        {...register('medications')}
                        className="min-h-[80px]"
                      />
                      <p className="text-xs text-gray-500">This helps us tailor your fitness and nutrition plan safely</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isLoading}
                    onClick={() => setCanSubmit(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate Plan
                      </>
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
