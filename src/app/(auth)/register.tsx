import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { AuthService } from '@/services/AuthService';
import { RegisterReq } from '@/models/AuthModels';
import { tokenStorage } from '@/services/tokenStorage';

import { router } from 'expo-router';

export default function Register() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const[role,setRole]=useState("user")
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async () => {
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try {
      setIsLoading(true);

      const request:RegisterReq={email:email , password:password , role }

      const data=await AuthService.register(request)

      console.log(data)

      await tokenStorage.saveRole(role)

      await tokenStorage.saveTokens(
        data.tokens.access,
        data.tokens.refresh
      )


      router.navigate("/(auth)/userDetails")

      
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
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
        className="px-9"
      >
        <View className="flex-1 justify-center py-12">
          {/* Header / Branding */}
          <View className="mb-10">
            <View className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 items-center justify-center mb-5">
              <Ionicons name="film-outline" size={26} color="#f59e0b" />
            </View>
            <Text className="text-3xl font-bold text-white tracking-tight">
              Join the Club
            </Text>
            <Text className="text-neutral-400 text-base mt-2">
              Create an account to review films, build watchlists, and discuss cinema.
            </Text>
          </View>

          {/* Error Banner */}
          {error && (
            <View className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 mb-5 flex-row items-center">
              <Ionicons name="alert-circle-outline" size={20} color="#ef4444" />
              <Text className="text-red-400 text-sm ml-2.5 flex-1">{error}</Text>
            </View>
          )}

          {/* Form Fields */}
          <View className="space-y-4">
            {/* Email Input */}
            <View>
              <Text className="text-neutral-300 text-sm font-medium mb-2">
                Email Address
              </Text>
              <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-4 h-14 focus:border-amber-500">
                <Ionicons name="mail-outline" size={20} color="#737373" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="cinephile@example.com"
                  placeholderTextColor="#525252"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  className="flex-1 text-white text-base ml-3"
                />
              </View>
            </View>

            {/* Password Input */}
            <View className="mt-4">
              <Text className="text-neutral-300 text-sm font-medium mb-2">
                Password
              </Text>
              <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-4 h-14">
                <Ionicons name="lock-closed-outline" size={20} color="#737373" />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Create a strong password"
                  placeholderTextColor="#525252"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  className="flex-1 text-white text-base ml-3"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#737373"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleRegister}
            disabled={isLoading}
            activeOpacity={0.85}
            className="bg-amber-500 h-14 rounded-xl items-center justify-center mt-8 shadow-lg shadow-amber-500/20"
          >
            {isLoading ? (
              <ActivityIndicator color="#0a0a0a" />
            ) : (
              <Text className="text-neutral-950 font-bold text-base tracking-wide">
                Create Account
              </Text>
            )}
          </TouchableOpacity>

          {/* Navigate to Login */}
          <View className="flex-row justify-center items-center mt-8">
            <Text className="text-neutral-400 text-sm">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={()=>{router.navigate("/(auth)/login")}}>
              <Text className="text-amber-500 font-semibold text-sm">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}