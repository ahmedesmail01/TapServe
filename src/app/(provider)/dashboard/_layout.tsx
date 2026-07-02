import React from 'react';
import { Stack } from 'expo-router';

export default function DashboardStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="active-job" options={{ headerShown: true, title: 'Active Job Details' }} />
    </Stack>
  );
}
