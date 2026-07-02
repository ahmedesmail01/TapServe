import React from 'react';
import { Stack } from 'expo-router';

export default function HomeStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="provider/[id]" options={{ headerShown: true, title: 'Provider Profile' }} />
      <Stack.Screen name="book" options={{ headerShown: true, title: 'Book Service' }} />
      <Stack.Screen name="checkout" options={{ headerShown: true, title: 'Secure Payment' }} />
      <Stack.Screen name="tracking" options={{ headerShown: true, title: 'Live Map Tracking' }} />
    </Stack>
  );
}
