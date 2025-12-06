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
  deleteExcersice: (id: string) => void;
}

const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

const STORAGE_KEY = '@fitness_exercises';

const defaultExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    description: 'Classic upper body exercise. Keep your body straight and lower yourself until your chest nearly touches the floor.',
    imageUri: 'https://media.istockphoto.com/id/1168751147/photo/young-strong-sweaty-focused-fit-muscular-man-with-big-muscles-performing-push-ups-with-one.webp?a=1&b=1&s=612x612&w=0&k=20&c=T_9cz3ijtUdLNg1Z1q9tqGFeTFC3bNEUAspfzNhC5I8=',
    completed: false,
  },
  {
    id: '2',
    name: 'Squats',
    description: 'Lower body strength exercise. Stand with feet shoulder-width apart and lower your body as if sitting back into a chair.',
    imageUri: 'https://media.istockphoto.com/id/614107160/photo/leg-day-at-the-gym.jpg?s=612x612&w=0&k=20&c=fWU8AYwYIWAFoxK2P_EmT4aPl6wLwKHOf5uXYgs0VZY=',
    completed: false,
  },
  {
    id: '3',
    name: 'Plank',
    description: 'Core strengthening exercise. Hold your body in a straight line, supported by your forearms and toes.',
    imageUri: 'https://media.istockphoto.com/id/1367331121/photo/athletic-man-doing-pushups-exercise-at-dark-gym.webp?a=1&b=1&s=612x612&w=0&k=20&c=SrBx5-TervT5GA6DFv4hSSu8-lmv6x8hWfth6-MX33Y=',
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
  const deleteExcersice = (id: string) => {
    const updated = exercises.filter(ex => ex.id!=id);
    
    saveExercises(updated);
  };

  const getExercise = (id: string) => {
    return exercises.find(ex => ex.id === id);
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise, toggleComplete, getExercise ,deleteExcersice}}>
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
