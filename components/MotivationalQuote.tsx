
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Sparkles, RefreshCw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Quote {
  content: string;
  author: string;
}

const fitnessQuotes: Quote[] = [
  { content: "No amount of worrying can change the future. Go easy on yourself, for the outcome of all affairs is determined by God's decree. If something is meant to go elsewhere, it will never come your way, but if it is yours by destiny, from you it cannot flee.", author: "Umar ibn Al-Khattāb (R.A)" },
  { content: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
  { content: "Success is what comes after you stop making excuses.", author: "Luis Galarza" },
  { content: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { content: "On every dishonest man, there are two watchmen, his possessions, and his way of living.", author: "Umar ibn Al-Khattāb (R.A)" },
  { content: "Fitness is not about being better than someone else. It's about being better than you used to be.", author: "Khloe Kardashian" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { content: "Fear the sins that you commit in secret, because the Witness of those sins is the Judge Himself!", author: "Ali ibn Abi Talib (R.A)" },
  { content: "Words, Without Power, Is Mere Philosophy.", author: "Muhammad Iqbal" },
];

export default function MotivationalQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      setQuote({
        content: data.quote,
        author: data.author
      });

    } catch (error) {
      console.log("API failed, using fallback:", error);
      
      const randomIndex = Math.floor(Math.random() * fitnessQuotes.length);
      setQuote(fitnessQuotes[randomIndex]);
    } finally {
      setIsLoading(false);
    }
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
          onPress={fetchQuote}
          disabled={isLoading}
          className={`bg-white/20 rounded-full p-2 active:opacity-70 ${isLoading ? 'opacity-50' : ''}`}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="white" /> 
          ) : (
            <RefreshCw size={16} color="white" />
          )}
        </Pressable>
      </View>

      <Text className="text-white text-xl font-semibold mb-3 leading-7">
        "{quote?.content || "Loading..."}"
      </Text>
      
      <Text className="text-white/70 text-sm font-medium">
        — {quote?.author || "..."}
      </Text>
    </LinearGradient>
  );
}
