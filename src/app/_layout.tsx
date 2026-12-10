import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { AnimatedSplashScreen } from "../components/AnimatedSplashScreen";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { ExpenseProvider } from "../context/ExpenseContext";

// Prevent native splash screen from auto-hiding until AnimatedSplashScreen takes over
SplashScreen.preventAutoHideAsync().catch(() => {});

function AppNavigator() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!session && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (session && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [session, loading, segments]);

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="add-expense" />
      <Stack.Screen name="edit-expense" />
    </Stack>
  );
}

function RootLayoutContent() {
  const { loading } = useAuth();
  const [splashFinished, setSplashFinished] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: "#0F1E1A" }}>
      <AppNavigator />
      {!splashFinished && (
        <AnimatedSplashScreen
          isReady={!loading}
          onAnimationComplete={() => setSplashFinished(true)}
        />
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ExpenseProvider>
        <RootLayoutContent />
      </ExpenseProvider>
    </AuthProvider>
  );
}
