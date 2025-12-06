import React, { useState } from "react";
import { View, Text, Image, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  Check,
  Circle,
  EllipsisVertical,
} from "lucide-react-native";
import { useExercises } from "@/contexts/ExerciseContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getExercise, toggleComplete, deleteExcersice } = useExercises();
  const [showDeleteBtn, setshowDeleteBtn] = useState(false);
  const exercise = getExercise(id as string);

  if (!exercise) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-600 text-lg">Exercise not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="relative">
          <Image
            source={{ uri: exercise.imageUri }}
            className="w-full h-96"
            resizeMode="cover"
          />
          <Pressable
            onPress={() => router.back()}
            className="absolute top-4 left-4 bg-white/90 rounded-full p-3 shadow-lg active:opacity-70"
          >
            <ArrowLeft size={24} color="#000" />
          </Pressable>
          <Pressable
            onPress={()=>setshowDeleteBtn(!showDeleteBtn)}
            className="absolute top-4 right-4 bg-white/90 rounded-full p-3 shadow-lg active:opacity-70"
          >
            <EllipsisVertical size={24} color="#000" />
          </Pressable>

          {showDeleteBtn && (
            <View className=" p-6 mb-6 absolute top-16 right-4">
              <Pressable
                onPress={() => {
                  deleteExcersice(exercise.id);
                  router.back();
                }}
                className="absolute top-[0.6rem] right-4 rounded-md bg-white/90  p-3 shadow-lg active:opacity-70"
              >
                <Text style={{'color':'red'}}>Delete Excercise</Text>
              </Pressable>
            </View>
          )}
        </View>

        <View className="px-6 py-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-3xl font-bold text-gray-900 flex-1">
              {exercise.name}
            </Text>
            {exercise.completed && (
              <View className="bg-green-100 rounded-full p-2">
                <Check size={24} color="#22c55e" strokeWidth={3} />
              </View>
            )}
          </View>

          <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
            <Text className="text-gray-700 text-base leading-7">
              {exercise.description}
            </Text>
          </View>

          <Pressable
            onPress={() => toggleComplete(exercise.id)}
            className={`rounded-2xl py-5 px-6 flex-row items-center justify-center shadow-lg active:opacity-80 ${
              exercise.completed ? "bg-gray-200" : "bg-purple-600"
            }`}
          >
            {exercise.completed ? (
              <>
                <Circle size={24} color="#6b7280" strokeWidth={2.5} />
                <Text className="text-gray-700 text-lg font-bold ml-3">
                  Mark as Incomplete
                </Text>
              </>
            ) : (
              <>
                <Check size={24} color="white" strokeWidth={2.5} />
                <Text className="text-white text-lg font-bold ml-3">
                  Mark as Completed
                </Text>
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
