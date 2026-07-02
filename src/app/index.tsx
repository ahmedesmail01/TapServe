import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

export default function Index() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      // User is not authenticated, send to onboarding
      router.replace('/(auth)/onboarding');
    } else if (user.role === 'customer') {
      // Logged in as customer, send to customer tab view
      router.replace('/home' as any);
    } else if (user.role === 'provider') {
      // Logged in as provider, send to provider dashboard
      router.replace('/dashboard' as any);
    }
  }, [user, isLoading]);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-dark">
      <ActivityIndicator size="large" color="#0F766E" />
    </View>
  );
}
