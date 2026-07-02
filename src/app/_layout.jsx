import {
  Stack,
  ThemeProvider,
  DarkTheme,
  DefaultTheme,
} from "expo-router";
import { useColorScheme } from "react-native";
import { AuthProvider } from "../context/authcontext";
import "../../global.css";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider
        value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
      >
        <Stack />
      </ThemeProvider>
    </AuthProvider>
  );
}