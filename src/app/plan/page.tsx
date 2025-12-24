'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import {
  Dumbbell,
  Utensils,
  Download,
  Save,
  Volume2,
  Home,
  Sparkles,
  Calendar,
  Clock,
  Flame,
  TrendingUp,
  Image as ImageIcon,
  RefreshCw,
  Heart,
  Zap,
  Target,
  X
} from 'lucide-react';
import { useFitnessPlan } from '@/contexts/FitnessPlanContext';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { FitnessPlan, WorkoutDay, DietDay, Exercise, Meal } from '@/types';
import { generateDetailedPDF } from '@/utils/pdfExport';
import Link from 'next/link';

export default function PlanPage() {
  const router = useRouter();
  const { currentPlan, userProfile, setCurrentPlan, savePlan } = useFitnessPlan();
  const { speak, stop, isSpeaking } = useTextToSpeech();
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<{ type: 'exercise' | 'meal'; name: string; description?: string } | null>(null);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [playingAudio, setPlayingAudio] = useState<'workout' | 'diet' | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!userProfile && !currentPlan) {
      router.push('/form');
      return;
    }

    if (userProfile && !currentPlan) {
      generatePlan();
    }
  }, [userProfile, currentPlan]);

  const generatePlan = async () => {
    if (!userProfile) return;

    setIsGenerating(true);

    // Simulate AI generation - In production, call your API
    await new Promise(resolve => setTimeout(resolve, 2000));

    const plan: FitnessPlan = {
      id: Date.now().toString(),
      userProfile: userProfile,
      workoutPlan: generateWorkoutPlan(),
      dietPlan: generateDietPlan(),
      createdAt: new Date().toISOString(),
    };

    setCurrentPlan(plan);
    setIsGenerating(false);
  };

  const generateWorkoutPlan = (): WorkoutDay[] => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const workoutDays = days.slice(0, userProfile?.workoutDaysPerWeek || 3);

    return workoutDays.map((day, index) => ({
      day,
      exercises: generateExercises(index),
    }));
  };

  const generateExercises = (dayIndex: number): Exercise[] => {
    const exercisePool = [
      { name: 'Push-ups', sets: 3, reps: '12-15', duration: '30 sec rest', instructions: 'Keep your back straight and core engaged' },
      { name: 'Squats', sets: 4, reps: '15-20', duration: '45 sec rest', instructions: 'Keep knees behind toes, chest up' },
      { name: 'Plank', sets: 3, reps: '45-60 sec', duration: '30 sec rest', instructions: 'Maintain straight line from head to heels' },
      { name: 'Lunges', sets: 3, reps: '12 each leg', duration: '30 sec rest', instructions: 'Step forward, lower back knee toward ground' },
      { name: 'Dumbbell Rows', sets: 3, reps: '12-15', duration: '45 sec rest', instructions: 'Pull weight to hip, squeeze shoulder blade' },
      { name: 'Bicycle Crunches', sets: 3, reps: '20', duration: '30 sec rest', instructions: 'Bring opposite elbow to knee' },
    ];

    return exercisePool.slice(dayIndex % 3, (dayIndex % 3) + 4);
  };

  const generateDietPlan = (): DietDay[] => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    return days.map(day => ({
      day,
      meals: {
        breakfast: { name: 'Oatmeal with berries and almonds', calories: 350, protein: 12, carbs: 45, fats: 10 },
        lunch: { name: 'Grilled chicken salad with quinoa', calories: 520, protein: 35, carbs: 40, fats: 18 },
        dinner: { name: 'Salmon with sweet potato and broccoli', calories: 580, protein: 38, carbs: 50, fats: 20 },
        snacks: [
          { name: 'Greek yogurt with honey', calories: 150, protein: 15, carbs: 20, fats: 3 },
          { name: 'Apple with almond butter', calories: 200, protein: 5, carbs: 25, fats: 8 },
        ],
      },
      totalCalories: 1800,
    }));
  };

  const handleSpeak = (text: string) => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const handleSavePlan = () => {
    if (currentPlan) {
      savePlan(currentPlan);
      alert('✅ Plan saved successfully!');
    }
  };

  const handleExportPDF = () => {
    if (currentPlan) {
      generateDetailedPDF(currentPlan);
    }
  };

  const handleRegeneratePlan = async () => {
    if (!userProfile) return;

    const confirmRegenerate = confirm('Are you sure you want to regenerate your plan? This will replace your current plan.');
    if (!confirmRegenerate) return;

    setIsGenerating(true);
    try {
      // Call the AI API to regenerate
      const response = await fetch('/api/generatePlan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userProfile),
      });

      const result = await response.json();

      if (result.success && result.plan) {
        // Same conversion logic as form page
        const aiPlan: FitnessPlan = {
          id: `plan-${Date.now()}`,
          userProfile,
          workoutPlan: result.plan.workoutPlan.days.map((day: any) => ({
            day: day.day,
            exercises: day.exercises.map((ex: any) => ({
              name: ex.name,
              sets: ex.sets,
              reps: ex.reps,
              rest: ex.rest,
              image: '',
              notes: ex.note || '',
            })),
          })),
          dietPlan: [{
            day: 'Daily',
            meals: {
              breakfast: {
                name: 'Breakfast',
                description: result.plan.dietPlan.breakfast,
                calories: 500,
                protein: parseInt(result.plan.dietPlan.macros.protein) / 4,
                carbs: parseInt(result.plan.dietPlan.macros.carbs) / 4,
                fats: parseInt(result.plan.dietPlan.macros.fat) / 4,
              },
              lunch: {
                name: 'Lunch',
                description: result.plan.dietPlan.lunch,
                calories: 600,
                protein: parseInt(result.plan.dietPlan.macros.protein) / 4,
                carbs: parseInt(result.plan.dietPlan.macros.carbs) / 4,
                fats: parseInt(result.plan.dietPlan.macros.fat) / 4,
              },
              dinner: {
                name: 'Dinner',
                description: result.plan.dietPlan.dinner,
                calories: 650,
                protein: parseInt(result.plan.dietPlan.macros.protein) / 4,
                carbs: parseInt(result.plan.dietPlan.macros.carbs) / 4,
                fats: parseInt(result.plan.dietPlan.macros.fat) / 4,
              },
              snacks: [{
                name: 'Snacks',
                description: result.plan.dietPlan.snacks,
                calories: 250,
                protein: parseInt(result.plan.dietPlan.macros.protein) / 4,
                carbs: parseInt(result.plan.dietPlan.macros.carbs) / 4,
                fats: parseInt(result.plan.dietPlan.macros.fat) / 4,
              }]
            },
            totalCalories: parseInt(result.plan.dietPlan.calories),
          }],
          tips: result.plan.tips,
          motivation: result.plan.motivation,
          createdAt: new Date().toISOString(),
        };

        setCurrentPlan(aiPlan);
        alert('✅ Plan regenerated successfully!');
      }
    } catch (error) {
      alert('Failed to regenerate plan. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageGeneration = (type: 'exercise' | 'meal', name: string, description?: string) => {
    setSelectedItem({ type, name, description });
    setGeneratedImageUrl(null); // Reset previous image
    setImageModalOpen(true);
  };

  const generateImage = async () => {
    if (!selectedItem) return;

    setGeneratingImage(true);
    setGeneratedImageUrl(null);

    try {
      // Call the image generation API
      const response = await fetch('/api/generateImage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: selectedItem.name,
          type: selectedItem.type,
          description: selectedItem.description,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate image');
      }

      if (result.success && result.imageUrl) {
        // Preload the image to ensure it's generated by Pollinations.ai
        await new Promise((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Failed to load image'));
          img.src = result.imageUrl;
        });

        setGeneratedImageUrl(result.imageUrl);
      } else {
        throw new Error('Invalid response from image API');
      }
    } catch (error: any) {
      console.error('Error generating image:', error);
      alert(error.message || 'Failed to generate image. Please try again.');
    } finally {
      setGeneratingImage(false);
    }
  };

  const handleCloseImageModal = () => {
    setImageModalOpen(false);
    setGeneratedImageUrl(null);
    setSelectedItem(null);
  };

  const getWorkoutText = () => {
    if (!currentPlan) return '';
    const workout = currentPlan.workoutPlan[selectedDay];
    return `${workout.day} workout. ${workout.exercises.map(ex =>
      `${ex.name}: ${ex.sets} sets of ${ex.reps}. ${ex.notes || ''}`
    ).join('. ')}`;
  };

  const getDietText = () => {
    if (!currentPlan || currentPlan.dietPlan.length === 0) return '';
    const diet = currentPlan.dietPlan[0];
    return `Daily meal plan. Breakfast: ${diet.meals.breakfast.description || diet.meals.breakfast.name}. Lunch: ${diet.meals.lunch.description || diet.meals.lunch.name}. Dinner: ${diet.meals.dinner.description || diet.meals.dinner.name}. Total calories: ${diet.totalCalories}`;
  };

  const handlePlayWorkout = async () => {
    if (!currentPlan) return;

    if (playingAudio === 'workout') {
      stopAudio();
      return;
    }

    const workoutText = currentPlan.workoutPlan.map((day, idx) =>
      `${day.day}. ${day.exercises.map(ex =>
        `${ex.name}: ${ex.sets} sets of ${ex.reps}. ${ex.notes || ''}`
      ).join('. ')}`
    ).join('. Next day. ');

    await playAudioFromAPI(workoutText, 'workout');
  };

  const handlePlayDiet = async () => {
    if (!currentPlan) return;

    if (playingAudio === 'diet') {
      stopAudio();
      return;
    }

    if (currentPlan.dietPlan.length === 0) return;

    const diet = currentPlan.dietPlan[0];
    const dietText = `Daily meal plan. Breakfast: ${diet.meals.breakfast.description || diet.meals.breakfast.name}. Lunch: ${diet.meals.lunch.description || diet.meals.lunch.name}. Dinner: ${diet.meals.dinner.description || diet.meals.dinner.name}. Snacks: ${diet.meals.snacks?.[0]?.description || 'Healthy snacks'}. Total daily calories: ${diet.totalCalories}.`;

    await playAudioFromAPI(dietText, 'diet');
  };

  const playAudioFromAPI = async (text: string, sectionType: 'workout' | 'diet') => {
    try {
      setPlayingAudio(sectionType);

      // Try API first
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          sectionType,
          voice: sectionType === 'workout' ? 'onyx' : 'nova'
        }),
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);

        audio.onended = () => {
          setPlayingAudio(null);
          setAudioElement(null);
        };

        audio.onerror = () => {
          setPlayingAudio(null);
          setAudioElement(null);
          // Fallback to browser TTS
          fallbackToBrowserTTS(text);
        };

        setAudioElement(audio);
        await audio.play();
      } else {
        // Fallback to browser TTS if API fails
        fallbackToBrowserTTS(text);
      }
    } catch (error) {
      console.error('TTS Error:', error);
      // Fallback to browser TTS
      fallbackToBrowserTTS(text);
    }
  };

  const fallbackToBrowserTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => {
        setPlayingAudio(null);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser.');
      setPlayingAudio(null);
    }
  };

  const stopAudio = () => {
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
      setAudioElement(null);
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setPlayingAudio(null);
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Generating Your Plan
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                AI is creating your personalized workout and diet plan...
              </p>
              <Progress value={66} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!currentPlan) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Your Fitness Plan
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              {currentPlan.motivation || 'AI-generated personalized workout and nutrition plan'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
            <Button
              onClick={handlePlayWorkout}
              variant={playingAudio === 'workout' ? 'default' : 'outline'}
              className="gap-2"
            >
              <Volume2 className={`w-4 h-4 ${playingAudio === 'workout' ? 'animate-pulse' : ''}`} />
              {playingAudio === 'workout' ? 'Stop Workout' : 'Play Workout'}
            </Button>
            <Button
              onClick={handlePlayDiet}
              variant={playingAudio === 'diet' ? 'default' : 'outline'}
              className="gap-2"
            >
              <Volume2 className={`w-4 h-4 ${playingAudio === 'diet' ? 'animate-pulse' : ''}`} />
              {playingAudio === 'diet' ? 'Stop Diet' : 'Play Diet'}
            </Button>
            <Button onClick={handleRegeneratePlan} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Regenerate
            </Button>
            <Button onClick={handleSavePlan} variant="outline" className="gap-2">
              <Save className="w-4 h-4" />
              Save
            </Button>
            <Button onClick={handleExportPDF} className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Download className="w-4 h-4" />
              PDF
            </Button>
          </div>
        </motion.div>

        {/* Profile Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 border-gray-200 dark:border-gray-700 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                {userProfile?.name}'s Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Age</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{userProfile?.age} years</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Goal</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                    {userProfile?.goal.replace('_', ' ')}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Level</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                    {userProfile?.fitnessLevel}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                    {userProfile?.workoutLocation}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Diet</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                    {userProfile?.dietPreference.replace('_', ' ')}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Days/Week</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {userProfile?.workoutDaysPerWeek} days
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tips Section */}
        {currentPlan.tips && currentPlan.tips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card className="border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
                  <Zap className="w-5 h-5" />
                  Pro Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {currentPlan.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2 text-blue-800 dark:text-blue-200">
                      <Target className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Two-Panel Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* LEFT PANEL - Workout Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Dumbbell className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Workout Plan
              </h2>
            </div>

            {/* Day Selector */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {currentPlan.workoutPlan.map((workout, index) => (
                <Button
                  key={index}
                  variant={selectedDay === index ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDay(index)}
                  className="whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {workout.day}
                </Button>
              ))}
            </div>

            {/* Exercise Cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDay}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {currentPlan.workoutPlan[selectedDay]?.exercises.map((exercise, index) => (
                  <ExerciseCard
                    key={index}
                    exercise={exercise}
                    index={index}
                    onImageClick={() => handleImageGeneration('exercise', exercise.name, exercise.notes)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT PANEL - Diet Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Utensils className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Nutrition Plan
              </h2>
            </div>

            {currentPlan.dietPlan.length > 0 && (
              <div className="space-y-3">
                {/* Total Calories */}
                <Card className="border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Flame className="w-5 h-5 text-orange-500" />
                        <span className="font-semibold text-gray-900 dark:text-white">Daily Calories</span>
                      </div>
                      <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {currentPlan.dietPlan[0].totalCalories} cal
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Breakfast */}
                <MealCard
                  meal={currentPlan.dietPlan[0].meals.breakfast}
                  mealType="Breakfast"
                  icon="🌅"
                  onImageClick={() => handleImageGeneration('meal', currentPlan.dietPlan[0].meals.breakfast.name || 'Breakfast', currentPlan.dietPlan[0].meals.breakfast.description)}
                />

                {/* Lunch */}
                <MealCard
                  meal={currentPlan.dietPlan[0].meals.lunch}
                  mealType="Lunch"
                  icon="☀️"
                  onImageClick={() => handleImageGeneration('meal', currentPlan.dietPlan[0].meals.lunch.name || 'Lunch', currentPlan.dietPlan[0].meals.lunch.description)}
                />

                {/* Dinner */}
                <MealCard
                  meal={currentPlan.dietPlan[0].meals.dinner}
                  mealType="Dinner"
                  icon="🌙"
                  onImageClick={() => handleImageGeneration('meal', currentPlan.dietPlan[0].meals.dinner.name || 'Dinner', currentPlan.dietPlan[0].meals.dinner.description)}
                />

                {/* Snacks */}
                {currentPlan.dietPlan[0].meals.snacks && currentPlan.dietPlan[0].meals.snacks.length > 0 && (
                  <MealCard
                    meal={currentPlan.dietPlan[0].meals.snacks[0]}
                    mealType="Snacks"
                    icon="🍎"
                    onImageClick={() => handleImageGeneration('meal', currentPlan.dietPlan[0].meals.snacks?.[0].name || 'Snacks', currentPlan.dietPlan[0].meals.snacks?.[0].description)}
                  />
                )}
              </div>
            )}
          </motion.div>
        </div>

        {/* Image Generation Modal */}
        <Dialog open={imageModalOpen} onOpenChange={handleCloseImageModal}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-purple-600" />
                {generatedImageUrl ? 'Generated Image' : 'Generate AI Image'}
              </DialogTitle>
              <DialogDescription>
                {selectedItem?.type === 'exercise' ? '🏋️ Exercise: ' : '🍽️ Meal: '}
                <strong>{selectedItem?.name}</strong>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {selectedItem?.description && !generatedImageUrl && (
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    💡 {selectedItem.description}
                  </p>
                </div>
              )}

              {generatingImage ? (
                <div className="py-12 text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
                      <Sparkles className="w-8 h-8 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      Creating your image...
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      This may take 10-30 seconds
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              ) : generatedImageUrl ? (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-2xl">
                    <img
                      src={generatedImageUrl}
                      alt={selectedItem?.name || 'Generated image'}
                      className="w-full h-auto object-cover"
                      loading="eager"
                      onError={(e) => {
                        console.error('Image failed to load:', generatedImageUrl);
                        const target = e.target as HTMLImageElement;
                        target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"%3E%3Crect fill="%23374151" width="1024" height="1024"/%3E%3Ctext x="50%25" y="45%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="48" fill="%239CA3AF"%3EImage Generation%3C/text%3E%3Ctext x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="32" fill="%236B7280"%3EFailed to Load%3C/text%3E%3C/svg%3E';
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/90 hover:bg-white backdrop-blur-sm"
                        onClick={() => window.open(generatedImageUrl, '_blank')}
                      >
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Open Full Size
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={generateImage}
                      variant="outline"
                      className="flex-1 gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Regenerate
                    </Button>
                    <Button
                      onClick={handleCloseImageModal}
                      className="flex-1 gap-2 bg-gradient-to-r from-blue-600 to-purple-600"
                    >
                      Done
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 rounded-lg border-2 border-dashed border-purple-300 dark:border-purple-700 text-center">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {selectedItem?.type === 'exercise'
                        ? 'Generate a realistic gym photo of this exercise'
                        : 'Generate professional food photography of this meal'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      🎨 Free AI generation via Pollinations.ai
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={generateImage}
                      className="flex-1 gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      <Sparkles className="w-4 h-4" />
                      Generate Image
                    </Button>
                    <Button variant="outline" onClick={handleCloseImageModal}>
                      Cancel
                    </Button>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    ✨ Completely free • No API key required
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function ExerciseCard({ exercise, index, onImageClick }: { exercise: Exercise; index: number; onImageClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      <Card className="border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-600 transition-all cursor-pointer group overflow-hidden">
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {exercise.name}
              </h4>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  {exercise.sets} sets × {exercise.reps}
                </span>
                {exercise.rest && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {exercise.rest} rest
                    </div>
                  </>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onImageClick();
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ImageIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </Button>
          </div>

          {exercise.notes && (
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed break-words">
              💡 {exercise.notes}
            </p>
          )}

          {/* Progress indicator */}
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Heart className="w-3 h-3" />
              <span>Exercise {index + 1}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function MealCard({ meal, mealType, icon, onImageClick }: { meal: Meal; mealType: string; icon: string; onImageClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      <Card className="border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-600 transition-all cursor-pointer group overflow-hidden">
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    {mealType}
                  </p>
                  <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {meal.name}
                  </h4>
                </div>
              </div>
              {meal.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 break-words">
                  {meal.description}
                </p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onImageClick();
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ImageIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </Button>
          </div>

          {/* Nutrition Info */}
          <div className="grid grid-cols-4 gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Flame className="w-3 h-3 text-orange-500" />
              </div>
              <p className="text-xs font-semibold text-gray-900 dark:text-white">{meal.calories}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">cal</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">💪</p>
              <p className="text-xs font-semibold text-gray-900 dark:text-white">{meal.protein}g</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">protein</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">🌾</p>
              <p className="text-xs font-semibold text-gray-900 dark:text-white">{meal.carbs}g</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">carbs</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">🥑</p>
              <p className="text-xs font-semibold text-gray-900 dark:text-white">{meal.fats || meal.fat || 0}g</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">fats</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
