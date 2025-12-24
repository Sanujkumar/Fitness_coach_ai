'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FitnessPlan, UserProfile } from '@/types';
import { saveToLocalStorage, getFromLocalStorage } from '@/utils/localStorage';

interface FitnessPlanContextType {
  currentPlan: FitnessPlan | null;
  savedPlans: FitnessPlan[];
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  setCurrentPlan: (plan: FitnessPlan) => void;
  savePlan: (plan: FitnessPlan) => void;
  loadSavedPlans: () => void;
  clearCurrentPlan: () => void;
}

const FitnessPlanContext = createContext<FitnessPlanContextType | undefined>(undefined);

export const FitnessPlanProvider = ({ children }: { children: ReactNode }) => {
  const [currentPlan, setCurrentPlanState] = useState<FitnessPlan | null>(null);
  const [savedPlans, setSavedPlans] = useState<FitnessPlan[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const setCurrentPlan = (plan: FitnessPlan) => {
    setCurrentPlanState(plan);
  };

  const savePlan = (plan: FitnessPlan) => {
    saveToLocalStorage(plan);
    loadSavedPlans();
  };

  const loadSavedPlans = () => {
    const plans = getFromLocalStorage();
    setSavedPlans(plans);
  };

  const clearCurrentPlan = () => {
    setCurrentPlanState(null);
    setUserProfile(null);
  };

  return (
    <FitnessPlanContext.Provider
      value={{
        currentPlan,
        savedPlans,
        userProfile,
        setUserProfile,
        setCurrentPlan,
        savePlan,
        loadSavedPlans,
        clearCurrentPlan,
      }}
    >
      {children}
    </FitnessPlanContext.Provider>
  );
};

export const useFitnessPlan = () => {
  const context = useContext(FitnessPlanContext);
  if (context === undefined) {
    throw new Error('useFitnessPlan must be used within a FitnessPlanProvider');
  }
  return context;
};
