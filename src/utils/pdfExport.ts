import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FitnessPlan } from '@/types';

export const generatePDF = async (plan: FitnessPlan, elementId: string): Promise<void> => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 10;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    pdf.save(`fitness-plan-${plan.id}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const generateDetailedPDF = (plan: FitnessPlan): void => {
  try {
    const pdf = new jsPDF();
    let yPosition = 20;

    // Title
    pdf.setFontSize(20);
    pdf.text('AI Fitness Coach - Personal Plan', 20, yPosition);
    yPosition += 15;

    // User Profile
    pdf.setFontSize(14);
    pdf.text('User Profile', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.text(`Age: ${plan.userProfile.age} | Gender: ${plan.userProfile.gender}`, 20, yPosition);
    yPosition += 7;
    pdf.text(`Weight: ${plan.userProfile.weight}kg | Height: ${plan.userProfile.height}cm`, 20, yPosition);
    yPosition += 7;
    pdf.text(`Fitness Level: ${plan.userProfile.fitnessLevel}`, 20, yPosition);
    yPosition += 15;

    // Workout Plan
    pdf.setFontSize(14);
    pdf.text('Workout Plan', 20, yPosition);
    yPosition += 10;

    plan.workoutPlan.forEach(day => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setFontSize(12);
      pdf.text(day.day, 20, yPosition);
      yPosition += 7;

      pdf.setFontSize(10);
      day.exercises.forEach(exercise => {
        if (yPosition > 270) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(`• ${exercise.name}: ${exercise.sets} sets x ${exercise.reps}`, 25, yPosition);
        yPosition += 6;
      });
      yPosition += 5;
    });

    // Diet Plan
    if (yPosition > 200) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFontSize(14);
    pdf.text('Diet Plan', 20, yPosition);
    yPosition += 10;

    plan.dietPlan.forEach(day => {
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setFontSize(12);
      pdf.text(day.day, 20, yPosition);
      yPosition += 7;

      pdf.setFontSize(10);
      pdf.text(`Breakfast: ${day.meals.breakfast.name} (${day.meals.breakfast.calories} cal)`, 25, yPosition);
      yPosition += 6;
      pdf.text(`Lunch: ${day.meals.lunch.name} (${day.meals.lunch.calories} cal)`, 25, yPosition);
      yPosition += 6;
      pdf.text(`Dinner: ${day.meals.dinner.name} (${day.meals.dinner.calories} cal)`, 25, yPosition);
      yPosition += 6;
      pdf.text(`Total: ${day.totalCalories} calories`, 25, yPosition);
      yPosition += 10;
    });

    pdf.save(`fitness-plan-${plan.id}.pdf`);
  } catch (error) {
    console.error('Error generating detailed PDF:', error);
    throw error;
  }
};
