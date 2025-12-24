import { FitnessPlan } from '@/types';

const STORAGE_KEY = 'fitness-plans';

export const saveToLocalStorage = (plan: FitnessPlan): void => {
  try {
    const existingPlans = getFromLocalStorage();
    const updatedPlans = [...existingPlans, plan];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getFromLocalStorage = (): FitnessPlan[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const deleteFromLocalStorage = (planId: string): void => {
  try {
    const existingPlans = getFromLocalStorage();
    const updatedPlans = existingPlans.filter(plan => plan.id !== planId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
  } catch (error) {
    console.error('Error deleting from localStorage:', error);
  }
};

export const getPlanById = (planId: string): FitnessPlan | null => {
  const plans = getFromLocalStorage();
  return plans.find(plan => plan.id === planId) || null;
};
