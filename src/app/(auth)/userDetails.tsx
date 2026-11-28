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
  Modal,
  Pressable,
  FlatList
 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { UserProfileReq } from '@/models/AuthModels';
import { AuthService } from '@/services/AuthService';
import { router } from 'expo-router';
import storageService from '@/services/storageService';
import { StackToolbar } from 'expo-router/build/layouts/stack-utils/index.js';


export interface CountryOption {
  label: string;
  code: string; // ISO 3166-1 alpha-2 code for TMDB with_origin_country
}

export const COUNTRIES: CountryOption[] = [
  { label: "United States", code: "US" },
  { label: "India", code: "IN" },
  { label: "United Kingdom", code: "GB" },
  { label: "South Korea", code: "KR" },
  { label: "Japan", code: "JP" },
  { label: "France", code: "FR" },
  { label: "Germany", code: "DE" },
  { label: "Canada", code: "CA" },
  { label: "Australia", code: "AU" },
  { label: "Brazil", code: "BR" },
];

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export default function UserDetails() {

  const [name, setName] = useState( '');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState( '');
  const [country, setCountry] = useState( '');

  const [profile, setProfile] = useState<UserProfileReq['profile']>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);

  const selectedCountry = COUNTRIES.find((item) => item.code === countryCode);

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

    

    const payload: UserProfileReq = {
      name: name.trim(),
      gender: gender.trim(),
      city: city.trim(),
      country: selectedCountry?.code ?? "",
      profile,
    };

    try {
      setIsSubmitting(true);

      console.log(payload)

      const res=await AuthService.createProfile(payload)

      console.log(selectedCountry?.code)


      await storageService.saveCountry(selectedCountry?.code ?? "IN")

      router.replace("/(main)/(tabs)/home")
      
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

          

        </View>

            <View className="flex-1">
                <Text className="text-neutral-300 text-sm font-medium mb-2">
                  Country
                </Text>

                <TouchableOpacity
                  onPress={() => setIsCountryModalOpen(true)}
                  activeOpacity={0.8}
                  className="flex-row items-center justify-between bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 h-14"
                >
                  <View className="flex-row items-center flex-1 mr-2">
                    <Ionicons name="globe-outline" size={20} color="#737373" />
                    <Text
                      numberOfLines={1}
                      className={`text-base ml-2.5 flex-1 ${
                        selectedCountry ? "text-white" : "text-neutral-500"
                      }`}
                    >
                      {selectedCountry ? selectedCountry.label : "Select Country"}
                    </Text>
                  </View>

                  <Ionicons name="chevron-down" size={20} color="#737373" />
                </TouchableOpacity>

                <Modal
                  visible={isCountryModalOpen}
                  transparent
                  animationType="fade"
                  onRequestClose={() => setIsCountryModalOpen(false)}
                >
                  <Pressable
                    onPress={() => setIsCountryModalOpen(false)}
                    className="flex-1 bg-black/70 justify-end"
                  >
                    <Pressable
                      onPress={(e) => e.stopPropagation()}
                      className="bg-neutral-900 border-t border-neutral-800 rounded-t-3xl max-h-[70%] pb-6"
                    >
                      <View className="flex-row items-center justify-between px-5 py-4 border-b border-neutral-800">
                        <Text className="text-white text-base font-semibold">
                          Select Country
                        </Text>
                        <TouchableOpacity
                          onPress={() => {
                            setCountryCode(null);
                            setIsCountryModalOpen(false);
                          }}
                        >
                          <Text className="text-amber-400 text-sm font-medium">Clear</Text>
                        </TouchableOpacity>
                      </View>

                      <FlatList
                        data={COUNTRIES}
                        keyExtractor={(item) => item.code}
                        renderItem={({ item }) => {
                          const isSelected = item.code === countryCode;
                          return (
                            <TouchableOpacity
                              onPress={() => {
                                setCountryCode(item.code);
                                console.log(item.code)

                                
                                setIsCountryModalOpen(false);
                              }}
                              className={`flex-row items-center justify-between px-5 py-3.5 border-b border-neutral-800/60 ${
                                isSelected ? "bg-amber-500/10" : ""
                              }`}
                            >
                              <View>
                                <Text
                                  className={`text-base ${
                                    isSelected ? "text-amber-400 font-semibold" : "text-white"
                                  }`}
                                >
                                  {item.label}
                                </Text>
                                <Text className="text-neutral-500 text-xs mt-0.5">
                                  {item.code}
                                </Text>
                              </View>

                              {isSelected && (
                                <Ionicons name="checkmark" size={20} color="#f59e0b" />
                              )}
                            </TouchableOpacity>
                          );
                        }}
                      />
                    </Pressable>
                  </Pressable>
                </Modal>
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