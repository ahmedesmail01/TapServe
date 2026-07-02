import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect, useRef } from 'react';
import { View, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import InteractiveMap from '../../../components/InteractiveMap';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { useBookingStore } from '../../../store/useBookingStore';
import { ChevronLeft, MessageSquare, Phone, MapPin, Clock } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

// San Francisco Coordinates
const CUSTOMER_LOCATION = {
  latitude: 37.7749,
  longitude: -122.4194,
};

const PROVIDER_START_LOCATION = {
  latitude: 37.7858,
  longitude: -122.4008,
};

export default function LiveTracking() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const router = useRouter();
  const bookings = useBookingStore((state) => state.bookings);
  const booking = bookings.find((b) => b.id === bookingId);

  // Animation State
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'accepted' | 'en_route' | 'arrived'>('accepted');
  const [eta, setEta] = useState(8); // ETA in minutes

  // Interpolated Coordinates
  const currentProviderLat = PROVIDER_START_LOCATION.latitude + (CUSTOMER_LOCATION.latitude - PROVIDER_START_LOCATION.latitude) * progress;
  const currentProviderLng = PROVIDER_START_LOCATION.longitude + (CUSTOMER_LOCATION.longitude - PROVIDER_START_LOCATION.longitude) * progress;

  useEffect(() => {
    // Start interpolation after 2 seconds
    const statusTimeout = setTimeout(() => {
      setStatus('en_route');
    }, 3000);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 0.02; // Ticks every 400ms, completes in ~20 seconds
        if (next >= 1) {
          clearInterval(interval);
          setStatus('arrived');
          setEta(0);
          return 1;
        }
        
        // Update ETA as provider approaches
        const remainingMinutes = Math.max(1, Math.round(8 * (1 - next)));
        setEta(remainingMinutes);
        return next;
      });
    }, 400);

    return () => {
      clearTimeout(statusTimeout);
      clearInterval(interval);
    };
  }, []);

  if (!booking) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text>Booking not found.</Text>
        <Button label="Go to Bookings" onPress={() => router.replace('/bookings' as any)} className="mt-4" />
      </SafeAreaView>
    );
  }

  // Get status string
  let statusText = 'Job Confirmed';
  if (status === 'en_route') statusText = 'Provider En Route';
  if (status === 'arrived') statusText = 'Provider Arrived!';

  return (
    <SafeAreaView className="flex-1 bg-slate-100 dark:bg-neutral-dark">
      {/* Top Header overlay */}
      <View className="absolute top-12 left-6 right-6 z-10 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={() => router.replace('/bookings' as any)}
          className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-md items-center justify-center"
        >
          <ChevronLeft size={24} color="#0F766E" />
        </TouchableOpacity>
        
        <Card className="flex-1 ml-4 py-3 px-4 flex-row items-center justify-center bg-white/95 dark:bg-neutral-900/95 shadow-md">
          <View className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-ping" />
          <Text className="font-bold text-sm text-neutral-800 dark:text-neutral-100">{statusText}</Text>
        </Card>
      </View>

      {/* Map View */}
      <InteractiveMap
        currentProviderLat={currentProviderLat}
        currentProviderLng={currentProviderLng}
        providerName={booking.providerName}
        providerAvatar={booking.providerAvatar}
        progress={progress}
        customerLocation={CUSTOMER_LOCATION}
        providerStartLocation={PROVIDER_START_LOCATION}
      />

      {/* Bottom Detail Drawer */}
      <View className="absolute bottom-6 left-6 right-6">
        <Card className="bg-white/95 dark:bg-neutral-900/95 shadow-xl p-5">
          {/* Top Row with ETA */}
          <View className="flex-row justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
            <View className="flex-row items-center">
              <Clock size={20} color="#0F766E" />
              <View className="ml-2">
                <Text className="text-xs text-neutral-400 uppercase font-semibold">Estimated Arrival</Text>
                <Text variant="h2" className="font-bold">
                  {status === 'arrived' ? 'Here Now' : `${eta} minutes`}
                </Text>
              </View>
            </View>
            
            <View className="items-end">
              <Text className="text-xs text-neutral-400 uppercase font-semibold">Job Type</Text>
              <Text className="font-bold text-base text-primary">{booking.category}</Text>
            </View>
          </View>

          {/* Provider Card Detail */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Image source={{ uri: booking.providerAvatar }} className="w-12 h-12 rounded-full mr-3" />
              <View>
                <Text variant="h3" className="font-bold">{booking.providerName}</Text>
                <Text className="text-xs text-neutral-500">Licensed Home Professional</Text>
              </View>
            </View>
            
            {/* Direct Interactions */}
            <View className="flex-row space-x-3">
              <TouchableOpacity className="w-10 h-10 rounded-full bg-neutral-light dark:bg-neutral-800 items-center justify-center border border-neutral-200/50">
                <Phone size={18} color="#0F766E" />
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => router.push({
                  pathname: '/bookings/chat/[id]' as any,
                  params: { id: booking.id }
                })}
                className="w-10 h-10 rounded-full bg-primary items-center justify-center"
              >
                <MessageSquare size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
}
