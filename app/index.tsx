import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Activity } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useExercises } from '@/contexts/ExerciseContext';
import ExerciseCard from '@/components/ExerciseCard';
import MotivationalQuote from '@/components/MotivationalQuote';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
  const { exercises } = useExercises();
  const router = useRouter();

  const completedCount = exercises.filter(ex => ex.completed).length;
  const progressPercent = exercises.length > 0 ? (completedCount / exercises.length) * 100 : 0;

  const HeaderComponent = () => (
    <View>
      <MotivationalQuote />
      
      {/* Progress Card */}
      <View 
        className="bg-white rounded-3xl p-5 mb-6 border border-gray-100"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className="bg-purple-100 rounded-full p-2 mr-3">
              <Activity size={18} color="#7c3aed" />
            </View>
            <Text className="text-gray-900 font-bold text-base">Today's Progress</Text>
          </View>
          <Text className="text-purple-600 font-bold text-lg">{Math.round(progressPercent)}%</Text>
        </View>
        
        {/* Progress Bar */}
        <View className="bg-gray-100 rounded-full h-3 overflow-hidden">
          <LinearGradient
            colors={['#7c3aed', '#a855f7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ 
              width: `${progressPercent}%`, 
              height: '100%', 
              borderRadius: 999 
            }}
          />
        </View>
        
        <Text className="text-gray-500 text-sm mt-3">
          {completedCount} of {exercises.length} exercises completed
        </Text>
      </View>
      
      <Text className="text-gray-900 font-bold text-lg mb-4">Your Exercises</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        {/* Header */}
        <View className="px-6 pt-8 pb-4">
          <Text className="text-gray-500 text-sm font-medium mb-1">Welcome back 👋</Text>
          <Text className="text-3xl font-bold text-gray-900">
            Fitness Tracker
          </Text>
        </View>

        <FlatList
          data={exercises}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
          ListHeaderComponent={<HeaderComponent />}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ExerciseCard
              exercise={item}
              onPress={() => router.push(`/exercise/${item.id}`)}
            />
          )}
        />

        {/* FAB */}
        <Pressable
          onPress={() => router.push('/add')}
          className="absolute bottom-8 right-6 active:scale-95"
          style={{
            shadowColor: '#7c3aed',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.4,
            shadowRadius: 16,
            elevation: 10,
          }}
        >
          <LinearGradient
            colors={['#7c3aed', '#a855f7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-full w-16 h-16 items-center justify-center"
            style={{ borderRadius: 32, width: 64, height: 64, alignItems: 'center', justifyContent: 'center' }}
          >
            <Plus size={28} color="white" strokeWidth={2.5} />
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
