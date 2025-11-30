import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Sparkles, RefreshCw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Quote {
  content: string;
  author: string;
}

const fitnessQuotes: Quote[] = [
  { content: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { content: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
  { content: "Success is what comes after you stop making excuses.", author: "Luis Galarza" },
  { content: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { content: "Don't limit your challenges. Challenge your limits.", author: "Unknown" },
  { content: "Fitness is not about being better than someone else. It's about being better than you used to be.", author: "Khloe Kardashian" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { content: "Strength does not come from physical capacity. It comes from an indomitable will.", author: "Mahatma Gandhi" },
  { content: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
];

export default function MotivationalQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    getRandomQuote();
  }, []);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * fitnessQuotes.length);
    setQuote(fitnessQuotes[randomIndex]);
  };

  return (
    <LinearGradient
      colors={['#7c3aed', '#a855f7', '#c084fc']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="rounded-3xl p-6 mb-6"
      style={{ borderRadius: 24 }}
    >
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View className="bg-white/20 rounded-full p-2 mr-3">
            <Sparkles size={18} color="white" />
          </View>
          <Text className="text-white font-bold text-xs tracking-wider">DAILY MOTIVATION</Text>
        </View>
        <Pressable 
          onPress={getRandomQuote}
          className="bg-white/20 rounded-full p-2 active:opacity-70"
        >
          <RefreshCw size={16} color="white" />
        </Pressable>
      </View>
      <Text className="text-white text-xl font-semibold mb-3 leading-7">
        "{quote?.content}"
      </Text>
      <Text className="text-white/70 text-sm font-medium">
        — {quote?.author}
      </Text>
    </LinearGradient>
  );
}
