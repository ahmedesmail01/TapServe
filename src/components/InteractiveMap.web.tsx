import React from 'react';
import { View } from 'react-native';
import { Text } from './ui/Text';
import { MapPin } from 'lucide-react-native';

interface InteractiveMapProps {
  currentProviderLat: number;
  currentProviderLng: number;
  providerName: string;
  providerAvatar: string;
  progress: number;
  customerLocation: { latitude: number; longitude: number };
  providerStartLocation: { latitude: number; longitude: number };
}

export default function InteractiveMap({
  currentProviderLat,
  currentProviderLng,
  providerName,
  providerAvatar,
  progress,
}: InteractiveMapProps) {
  return (
    <View className="flex-1 items-center justify-center bg-slate-200 dark:bg-neutral-800">
      <MapPin size={48} color="#0F766E" />
      <Text className="mt-4 font-bold text-center">Interactive Map View</Text>
      <Text className="text-sm text-neutral-500 mt-1">
        Simulated coordinates: {currentProviderLat.toFixed(4)}, {currentProviderLng.toFixed(4)}
      </Text>
      <Text className="text-xs text-neutral-400 mt-2">
        ({Math.round(progress * 100)}% progress completed)
      </Text>
    </View>
  );
}
