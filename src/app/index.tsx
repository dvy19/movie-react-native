import { router } from "expo-router";
import { View, Text } from "react-native";
import {  Pressable } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-600 px-6">
      <Text className="text-3xl font-bold text-white">
        NativeWind Working!
      </Text>

      <Pressable
        onPress={()=>{router.navigate("/(auth)/register")}}
      
      className="mt-6 rounded-xl bg-white px-8 py-3 active:opacity-70">
        <Text className="text-base font-bold text-blue-600">
          Continue in the App
        </Text>
      </Pressable>
    </View>
  );
}