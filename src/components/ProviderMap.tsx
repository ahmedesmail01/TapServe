import React from 'react';
import { View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { MapPin } from 'lucide-react-native';

interface ProviderMapProps {
  customerLocation: { latitude: number; longitude: number };
  address: string;
}

export default function ProviderMap({ customerLocation }: ProviderMapProps) {
  return (
    <MapView
      className="flex-1"
      initialRegion={{
        latitude: customerLocation.latitude,
        longitude: customerLocation.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      }}
    >
      {/* Customer Location Pin */}
      <Marker coordinate={customerLocation} title="Client Location">
        <View className="bg-primary/20 w-12 h-12 rounded-full items-center justify-center border border-primary">
          <MapPin size={24} color="#0F766E" />
        </View>
      </Marker>
    </MapView>
  );
}
