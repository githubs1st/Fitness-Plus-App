import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { Check, ChevronRight, Dumbbell } from 'lucide-react-native';
import { Exercise } from '@/contexts/ExerciseContext';

interface ExerciseCardProps {
  exercise: Exercise;
  onPress: () => void;
}

export default function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  
  return (
    <Pressable
      onPress={onPress}
      className={`bg-white rounded-3xl overflow-hidden mb-4 active:scale-98 ${
        exercise.completed ? 'border-2 border-green-400' : 'border border-gray-100'
      }`}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
      }}
    >
      <View className="relative">
        <Image
          source={{ uri: exercise.imageUri }}
          className="w-full h-44"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/10" />
        {exercise.completed && (
          <View className="absolute top-3 right-3 bg-green-500 rounded-full p-2.5 shadow-lg">
            <Check size={18} color="white" strokeWidth={3} />
          </View>
        )}
        <View className="absolute bottom-3 left-3 bg-white/90 rounded-full px-3 py-1.5 flex-row items-center">
          <Dumbbell size={14} color="#7c3aed" />
          <Text className="text-purple-700 text-xs font-semibold ml-1.5">
            {exercise.completed ? 'Completed' : 'Exercise'}
          </Text>
        </View>
      </View>
      <View className="p-5">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 mr-3">
            <Text className="text-xl font-bold text-gray-900 mb-1.5">
              {exercise.name}
            </Text>
            <Text className="text-gray-500 text-sm leading-5" numberOfLines={2}>
              {exercise.description}
            </Text>
          </View>
          <View className="bg-purple-100 rounded-full p-2.5">
            <ChevronRight size={20} color="#7c3aed" />
          </View>
        </View>
      </View>
    </Pressable>
  );
}
