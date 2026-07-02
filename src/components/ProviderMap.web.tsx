import React from 'react';
import { View } from 'react-native';
import { Text } from './ui/Text';
import { MapPin } from 'lucide-react-native';

interface ProviderMapProps {
  customerLocation: { latitude: number; longitude: number };
  address: string;
}

export default function ProviderMap({ address }: ProviderMapProps) {
  return (
    <View className="flex-1 items-center justify-center bg-slate-200 dark:bg-neutral-800">
      <MapPin size={48} color="#0F766E" />
      <Text className="mt-4 font-bold">Route Map View</Text>
      <Text className="text-xs text-neutral-500 mt-1">Navigating to: {address}</Text>
    </View>
  );
}
