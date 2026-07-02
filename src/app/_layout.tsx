import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useAuthStore } from '../store/useAuthStore';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme, View, ActivityIndicator } from 'react-native';
import '../global.css';
let Notifications: any = null;
try {
  Notifications = require('expo-notifications');
  if (Notifications) {
    // Configure push notifications behavior
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      } as any),
    });
  }
} catch (e) {
  console.log('ℹ️ expo-notifications is not supported in this environment (e.g. Expo Go on Android). Bypassing push notification APIs.');
}

export default function RootLayout() {
  const { initialize, isLoading } = useAuthStore();
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Initialize Auth Session
    initialize();

    // Register for local notifications
    const registerNotifications = async () => {
      if (!Notifications) return;
      try {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }
        if (finalStatus !== 'granted') {
          console.warn('Failed to get push token for push notification!');
        }
      } catch (err) {
        console.warn('Error requesting notification permissions:', err);
      }
    };
    
    registerNotifications();
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-dark">
        <ActivityIndicator size="large" color="#0F766E" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" options={{ gestureEnabled: false }} />
        <Stack.Screen name="(customer)" options={{ gestureEnabled: false }} />
        <Stack.Screen name="(provider)" options={{ gestureEnabled: false }} />
      </Stack>
    </>
  );
}
