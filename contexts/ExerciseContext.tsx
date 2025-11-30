import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Exercise {
  id: string;
  name: string;
  description: string;
  imageUri: string;
  completed: boolean;
}

interface ExerciseContextType {
  exercises: Exercise[];
  addExercise: (exercise: Omit<Exercise, 'id' | 'completed'>) => void;
  toggleComplete: (id: string) => void;
  getExercise: (id: string) => Exercise | undefined;
}

const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

const STORAGE_KEY = '@fitness_exercises';

const defaultExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    description: 'Classic upper body exercise. Keep your body straight and lower yourself until your chest nearly touches the floor.',
    imageUri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    completed: false,
  },
  {
    id: '2',
    name: 'Squats',
    description: 'Lower body strength exercise. Stand with feet shoulder-width apart and lower your body as if sitting back into a chair.',
    imageUri: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
    completed: false,
  },
  {
    id: '3',
    name: 'Plank',
    description: 'Core strengthening exercise. Hold your body in a straight line, supported by your forearms and toes.',
    imageUri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    completed: false,
  },
  {
    id: '4',
    name: 'Lunges',
    description: 'Leg and glute exercise. Step forward with one leg and lower your hips until both knees are bent at 90 degrees.',
    imageUri: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=800&q=80',
    completed: false,
  },
];

export function ExerciseProvider({ children }: { children: React.ReactNode }) {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setExercises(JSON.parse(stored));
      } else {
        setExercises(defaultExercises);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultExercises));
      }
    } catch (error) {
      console.error('Failed to load exercises:', error);
      setExercises(defaultExercises);
    }
  };

  const saveExercises = async (newExercises: Exercise[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newExercises));
      setExercises(newExercises);
    } catch (error) {
      console.error('Failed to save exercises:', error);
    }
  };

  const addExercise = (exercise: Omit<Exercise, 'id' | 'completed'>) => {
    const newExercise: Exercise = {
      ...exercise,
      id: Date.now().toString(),
      completed: false,
    };
    const updated = [...exercises, newExercise];
    saveExercises(updated);
  };

  const toggleComplete = (id: string) => {
    const updated = exercises.map(ex =>
      ex.id === id ? { ...ex, completed: !ex.completed } : ex
    );
    saveExercises(updated);
  };

  const getExercise = (id: string) => {
    return exercises.find(ex => ex.id === id);
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise, toggleComplete, getExercise }}>
      {children}
    </ExerciseContext.Provider>
  );
}

export function useExercises() {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercises must be used within ExerciseProvider');
  }
  return context;
}
