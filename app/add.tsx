import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { ArrowLeft, Camera, Image as ImageIcon } from 'lucide-react-native';
import { useExercises } from '@/contexts/ExerciseContext';

export default function AddExerciseScreen() {
  const router = useRouter();
  const { addExercise } = useExercises();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState('');

  const requestPermissions = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (cameraPermission.status !== 'granted' || mediaPermission.status !== 'granted') {
      Alert.alert(
        'Permissions Required',
        'Camera and photo library permissions are needed to add images.'
      );
      return false;
    }
    return true;
  };

  const pickImageFromCamera = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const pickImageFromGallery = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter an exercise name.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validation Error', 'Please enter a description.');
      return;
    }
    if (!imageUri) {
      Alert.alert('Validation Error', 'Please select an image.');
      return;
    }

    addExercise({ name: name.trim(), description: description.trim(), imageUri });
    Alert.alert('Success', 'Exercise added successfully!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="px-6 pt-6 pb-8">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={() => router.back()}
              className="bg-white rounded-full p-3 shadow-sm active:opacity-70"
            >
              <ArrowLeft size={24} color="#000" />
            </Pressable>
            <Text className="text-3xl font-bold text-gray-900 ml-4">
              Add Exercise
            </Text>
          </View>

          <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
            <Text className="text-gray-700 font-semibold mb-2">Exercise Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g., Burpees"
              className="bg-gray-50 rounded-xl px-4 py-4 text-base text-gray-900"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
            <Text className="text-gray-700 font-semibold mb-2">Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Describe how to perform this exercise..."
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="bg-gray-50 rounded-xl px-4 py-4 text-base text-gray-900 min-h-[120px]"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
            <Text className="text-gray-700 font-semibold mb-4">Exercise Image</Text>
            
            {imageUri ? (
              <View className="mb-4">
                <Image
                  source={{ uri: imageUri }}
                  className="w-full h-48 rounded-xl"
                  resizeMode="cover"
                />
                <Pressable
                  onPress={() => setImageUri('')}
                  className="absolute top-2 right-2 bg-red-500 rounded-full px-4 py-2 active:opacity-80"
                >
                  <Text className="text-white font-semibold text-sm">Remove</Text>
                </Pressable>
              </View>
            ) : (
              <View className="bg-gray-100 rounded-xl h-48 items-center justify-center mb-4">
                <ImageIcon size={48} color="#9ca3af" />
                <Text className="text-gray-500 mt-2">No image selected</Text>
              </View>
            )}

            <View className="flex-row gap-3">
              <Pressable
                onPress={pickImageFromCamera}
                className="flex-1 bg-purple-600 rounded-xl py-4 flex-row items-center justify-center active:opacity-80"
              >
                <Camera size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Camera</Text>
              </Pressable>

              <Pressable
                onPress={pickImageFromGallery}
                className="flex-1 bg-purple-600 rounded-xl py-4 flex-row items-center justify-center active:opacity-80"
              >
                <ImageIcon size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Gallery</Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            onPress={handleSubmit}
            className="bg-purple-600 rounded-2xl py-5 items-center shadow-lg active:opacity-80"
          >
            <Text className="text-white text-lg font-bold">Add Exercise</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
