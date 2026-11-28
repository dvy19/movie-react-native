import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { UserProfileReq } from '@/models/AuthModels';
import { AuthService } from '@/services/AuthService';
import { router } from 'expo-router';



const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export default function UserDetails() {

  const [name, setName] = useState( '');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState( '');
  const [country, setCountry] = useState( '');

  const [profile, setProfile] = useState<UserProfileReq['profile']>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePickImage = async () => {
    setError(null);

    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission Required',
        'Allow gallery access in settings to upload a profile photo.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];
    const fallbackName = asset.uri.split('/').pop() || 'profile.jpg';
    const fileName = asset.fileName || fallbackName;
    const mimeType = asset.mimeType || 'image/jpeg';

    setProfile({
      uri: asset.uri,
      name: fileName,
      type: mimeType,
    });
  };

  const handleRemoveImage = () => {
    setProfile(null);
  };

  const handleSave = async () => {
    setError(null);

    if (!name.trim() || !gender.trim() || !city.trim() || !country.trim()) {
      setError('Please fill out your name, gender, city, and country.');
      return;
    }

    const payload: UserProfileReq = {
      name: name.trim(),
      gender: gender.trim(),
      city: city.trim(),
      country: country.trim(),
      profile,
    };

    try {
      setIsSubmitting(true);

      const res=await AuthService.createProfile(payload)

      router.push("/(main)/(tabs)/home")
      
    } catch {
      setError('Could not save profile details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-neutral-950"
    >
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        className="px-6"
      >
        <View className="flex-1 justify-center py-10">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-3xl font-bold text-white tracking-tight">
              Your Profile
            </Text>
            <Text className="text-neutral-400 text-base mt-1.5">
              Add a photo and location details for your movie community profile.
            </Text>
          </View>

          {/* Avatar Picker */}
          <View className="items-center mb-8">
            <View className="relative">
              <TouchableOpacity
                onPress={handlePickImage}
                activeOpacity={0.85}
                className="w-28 h-28 rounded-full bg-neutral-900 border-2 border-dashed border-neutral-700 items-center justify-center overflow-hidden"
              >
                {profile?.uri ? (
                  <Image
                    source={{ uri: profile.uri }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="items-center">
                    <Ionicons name="camera-outline" size={28} color="#f59e0b" />
                    <Text className="text-neutral-400 text-xs mt-1">
                      Upload
                    </Text>
                  </View>
                )}
              </TouchableOpacity>

              {profile?.uri && (
                <TouchableOpacity
                  onPress={handleRemoveImage}
                  accessibilityLabel="Remove profile photo"
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 items-center justify-center"
                >
                  <Ionicons name="close" size={16} color="#f87171" />
                </TouchableOpacity>
              )}
            </View>
            <Text className="text-neutral-500 text-xs mt-2.5">
              Tap avatar to choose a square photo from your phone
            </Text>
          </View>

          {/* Error Banner */}
          {error && (
            <View className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 mb-5 flex-row items-center">
              <Ionicons name="alert-circle-outline" size={20} color="#ef4444" />
              <Text className="text-red-400 text-sm ml-2.5 flex-1">{error}</Text>
            </View>
          )}

          {/* Name */}
          <View className="mb-4">
            <Text className="text-neutral-300 text-sm font-medium mb-2">
              Full Name
            </Text>
            <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-4 h-14">
              <Ionicons name="person-outline" size={20} color="#737373" />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                placeholderTextColor="#525252"
                autoCapitalize="words"
                className="flex-1 text-white text-base ml-3"
              />
            </View>
          </View>

          {/* Gender */}
          <View className="mb-4">
            <Text className="text-neutral-300 text-sm font-medium mb-2">
              Gender
            </Text>
            <View className="flex-row flex-wrap gap-2 mb-2.5">
              {GENDER_OPTIONS.map((option) => {
                const selected = gender === option;
                return (
                  <TouchableOpacity
                    key={option}
                    onPress={() => setGender(option)}
                    className={`px-3.5 py-2 rounded-xl border ${
                      selected
                        ? 'bg-amber-500/15 border-amber-500'
                        : 'bg-neutral-900 border-neutral-800'
                    }`}
                  >
                    <Text
                      className={`text-sm font-medium ${
                        selected ? 'text-amber-400' : 'text-neutral-300'
                      }`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-4 h-12">
              <Ionicons name="sparkles-outline" size={18} color="#737373" />
              <TextInput
                value={gender}
                onChangeText={setGender}
                placeholder="Or type custom gender"
                placeholderTextColor="#525252"
                className="flex-1 text-white text-sm ml-3"
              />
            </View>
          </View>

          {/* City & Country */}
          <View className="flex-row gap-3 mb-8">
            <View className="flex-1">
              <Text className="text-neutral-300 text-sm font-medium mb-2">
                City
              </Text>
              <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 h-14">
                <Ionicons name="location-outline" size={20} color="#737373" />
                <TextInput
                  value={city}
                  onChangeText={setCity}
                  placeholder="City"
                  placeholderTextColor="#525252"
                  autoCapitalize="words"
                  className="flex-1 text-white text-base ml-2.5"
                />
              </View>
            </View>

            <View className="flex-1">
              <Text className="text-neutral-300 text-sm font-medium mb-2">
                Country
              </Text>
              <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 h-14">
                <Ionicons name="globe-outline" size={20} color="#737373" />
                <TextInput
                  value={country}
                  onChangeText={setCountry}
                  placeholder="Country"
                  placeholderTextColor="#525252"
                  autoCapitalize="words"
                  className="flex-1 text-white text-base ml-2.5"
                />
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={isSubmitting}
            activeOpacity={0.85}
            className="bg-amber-500 h-14 rounded-xl items-center justify-center shadow-lg shadow-amber-500/20"
          >
            {isSubmitting ? (
              <ActivityIndicator color="#0a0a0a" />
            ) : (
              <Text className="text-neutral-950 font-bold text-base tracking-wide">
                Save Profile
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}