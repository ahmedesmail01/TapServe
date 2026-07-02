import React, { useRef, useEffect } from 'react';
import { View, Image } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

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
  customerLocation,
  providerStartLocation,
}: InteractiveMapProps) {
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.animateCamera({
        center: {
          latitude: currentProviderLat,
          longitude: currentProviderLng,
        },
      }, { duration: 1000 });
    }
  }, [currentProviderLat, currentProviderLng]);

  return (
    <MapView
      ref={mapRef}
      className="flex-1"
      initialRegion={{
        latitude: (providerStartLocation.latitude + customerLocation.latitude) / 2,
        longitude: (providerStartLocation.longitude + customerLocation.longitude) / 2,
        latitudeDelta: 0.03,
        longitudeDelta: 0.03,
      }}
    >
      {/* Customer Destination Marker */}
      <Marker coordinate={customerLocation} title="My Location">
        <View className="bg-primary/20 w-10 h-10 rounded-full items-center justify-center border border-primary">
          <View className="bg-primary w-4 h-4 rounded-full border border-white" />
        </View>
      </Marker>

      {/* Provider Moving Marker */}
      <Marker
        coordinate={{ latitude: currentProviderLat, longitude: currentProviderLng }}
        title={providerName}
      >
        <View className="bg-accent/20 w-12 h-12 rounded-full items-center justify-center border border-accent">
          <Image source={{ uri: providerAvatar }} className="w-8 h-8 rounded-full border border-white" />
        </View>
      </Marker>

      {/* Route path */}
      <Polyline
        coordinates={[
          { latitude: currentProviderLat, longitude: currentProviderLng },
          customerLocation,
        ]}
        strokeColor="#0F766E"
        strokeWidth={4}
        lineDashPattern={[5, 5]}
      />
    </MapView>
  );
}
