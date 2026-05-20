import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
          fullScreenGestureEnabled: false,
        }}>
        <Stack.Screen name="index" options={{ gestureEnabled: false }} />
        <Stack.Screen
          name="welcome"
          options={{ gestureEnabled: true, fullScreenGestureEnabled: false }}
        />
        <Stack.Screen
          name="login"
          options={{ gestureEnabled: true, fullScreenGestureEnabled: false }}
        />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="restaurant" options={{ headerShown: false }} />
        <Stack.Screen name="checkout" options={{ fullScreenGestureEnabled: false }} />
        <Stack.Screen name="payment-success" options={{ gestureEnabled: false }} />
        <Stack.Screen name="feedback" options={{ gestureEnabled: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
