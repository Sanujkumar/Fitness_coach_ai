'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Home,
  Plus,
  Calendar,
  Trash2,
  Eye,
  Dumbbell,
  TrendingUp
} from 'lucide-react';
import { useFitnessPlan } from '@/contexts/FitnessPlanContext';
import { getFromLocalStorage, deleteFromLocalStorage } from '@/utils/localStorage';
import { FitnessPlan } from '@/types';

export default function SavedPlansPage() {
  const router = useRouter();
  const { setCurrentPlan, setUserProfile, loadSavedPlans } = useFitnessPlan();
  const [plans, setPlans] = useState<FitnessPlan[]>([]);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = () => {
    const savedPlans = getFromLocalStorage();
    setPlans(savedPlans);
  };

  const handleViewPlan = (plan: FitnessPlan) => {
    setUserProfile(plan.userProfile);
    setCurrentPlan(plan);
    router.push('/plan');
  };

  const handleDeletePlan = (planId: string) => {
    if (confirm('Are you sure you want to delete this plan?')) {
      deleteFromLocalStorage(planId);
      loadPlans();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Saved Fitness Plans
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              View and manage your saved workout and diet plans
            </p>
          </div>

          <div className="flex gap-2">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
            <Link href="/form">
              <Button className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600">
                <Plus className="w-4 h-4" />
                New Plan
              </Button>
            </Link>
          </div>
        </div>

        {/* Plans Grid */}
        {plans.length === 0 ? (
          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="py-16">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                    <Dumbbell className="w-10 h-10 text-gray-400" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  No Saved Plans
                </h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                  You haven't saved any fitness plans yet. Create your first personalized plan to get started!
                </p>
                <Link href="/form">
                  <Button size="lg" className="gap-2 mt-4">
                    <Plus className="w-4 h-4" />
                    Create Your First Plan
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">
                          {plan.userProfile.name}'s Plan
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 text-xs">
                          <Calendar className="w-3 h-3" />
                          {formatDate(plan.createdAt)}
                        </CardDescription>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Goal:</span>
                        <span className="font-medium text-gray-900 dark:text-white capitalize">
                          {plan.userProfile.goal.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Level:</span>
                        <span className="font-medium text-gray-900 dark:text-white capitalize">
                          {plan.userProfile.fitnessLevel}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Location:</span>
                        <span className="font-medium text-gray-900 dark:text-white capitalize">
                          {plan.userProfile.workoutLocation}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Diet:</span>
                        <span className="font-medium text-gray-900 dark:text-white capitalize">
                          {plan.userProfile.dietPreference.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleViewPlan(plan)}
                        className="flex-1 gap-2"
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button
                        onClick={() => handleDeletePlan(plan.id)}
                        variant="outline"
                        size="sm"
                        className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {plans.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {plans.length}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Plans</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {plans.reduce((acc, plan) => acc + plan.workoutPlan.length, 0)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Workout Days</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {plans.reduce((acc, plan) => acc + plan.dietPlan.length, 0)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Diet Days</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      {formatDate(plans[plans.length - 1].createdAt)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Latest Plan</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
