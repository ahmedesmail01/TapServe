import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect } from 'react';
import { View, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useBookingStore } from '../../../store/useBookingStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Calendar, MapPin, MessageSquare, Compass, ShieldAlert } from 'lucide-react-native';

export default function BookingsHistory() {
  const { bookings, loadBookings, isLoading } = useBookingStore();
  const router = useRouter();

  useEffect(() => {
    loadBookings();
  }, []);

  const getStatusType = (status: string) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'accepted':
      case 'in_progress':
        return 'info';
      case 'completed':
        return 'success';
      case 'declined':
        return 'error';
      default:
        return 'neutral';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* Header */}
      <View className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
        <Text variant="h2" className="font-bold">My Bookings</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0F766E" />
        </View>
      ) : bookings.length === 0 ? (
        <View className="flex-1 justify-center items-center px-6">
          <ShieldAlert size={48} color="#9CA3AF" />
          <Text variant="h3" className="font-bold mt-4 mb-2 text-center">No bookings found</Text>
          <Text className="text-sm text-neutral-500 text-center mb-6">
            You haven't requested any services yet. Find a provider on the home tab to get started.
          </Text>
          <Button
            label="Find Providers"
            variant="primary"
            onPress={() => router.push('/home' as any)}
          />
        </View>
      ) : (
        <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
          {bookings.map((booking) => (
            <Card key={booking.id} className="mb-4 p-5 border border-neutral-100 dark:border-neutral-800">
              {/* Header block inside card */}
              <View className="flex-row justify-between items-start mb-4">
                <View className="flex-row items-center">
                  <Image source={{ uri: booking.providerAvatar }} className="w-12 h-12 rounded-xl mr-3" />
                  <View>
                    <Text className="font-bold text-base">{booking.providerName}</Text>
                    <Text className="text-xs text-primary font-semibold">{booking.category}</Text>
                  </View>
                </View>
                <Badge label={booking.status} type={getStatusType(booking.status)} />
              </View>

              {/* Booking specifications */}
              <View className="space-y-2 mb-4 border-b border-neutral-100 dark:border-neutral-800 pb-4">
                <View className="flex-row items-center">
                  <Calendar size={14} color="#9CA3AF" />
                  <Text className="text-xs text-neutral-500 ml-2">{booking.date} at {booking.time}</Text>
                </View>
                
                <View className="flex-row items-center mt-1">
                  <MapPin size={14} color="#9CA3AF" />
                  <Text className="text-xs text-neutral-500 ml-2" numberOfLines={1}>{booking.address}</Text>
                </View>
              </View>

              {/* Pricing & Actions */}
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-[10px] text-neutral-400 uppercase font-semibold">Total Paid</Text>
                  <Text className="font-bold text-lg text-primary">${booking.total.toFixed(2)}</Text>
                </View>
                
                <View className="flex-row space-x-3">
                  <TouchableOpacity
                    onPress={() => router.push({
                      pathname: '/bookings/chat/[id]' as any,
                      params: { id: booking.id }
                    })}
                    className="flex-row items-center px-4 py-2 bg-neutral-light dark:bg-neutral-800 rounded-xl mr-2"
                  >
                    <MessageSquare size={16} color="#0F766E" />
                    <Text className="text-xs font-semibold text-primary ml-1.5">Chat</Text>
                  </TouchableOpacity>

                  {(booking.status === 'accepted' || booking.status === 'in_progress') && (
                    <TouchableOpacity
                      onPress={() => router.push({
                        pathname: '/home/tracking' as any,
                        params: { bookingId: booking.id }
                      })}
                      className="flex-row items-center px-4 py-2 bg-primary rounded-xl"
                    >
                      <Compass size={16} color="#FFFFFF" />
                      <Text className="text-xs font-semibold text-white ml-1.5">Track</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </Card>
          ))}
          <View className="h-10" />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
