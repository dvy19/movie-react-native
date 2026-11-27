
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";

import "../../global.css";

export default function RootLayout() {
  return <Stack   screenOptions={{
        headerShown: false,
  }}/>;
};

