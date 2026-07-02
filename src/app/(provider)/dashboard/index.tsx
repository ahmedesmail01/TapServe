import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect, useState } from 'react';
import { View, ScrollView, Switch, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useProviderStore } from '../../../store/useProviderStore';
import { useBookingStore } from '../../../store/useBookingStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Clock, MapPin, DollarSign, Bell, User, CheckCircle, ChevronRight } from 'lucide-react-native';

export default function ProviderDashboard() {
  const router = useRouter();
  
  // Zustand States
  const {
    isOnline,
    incomingRequest,
    activeJob,
    totalEarnings,
    toggleOnline,
    setIncomingRequest,
    loadProviderState,
    acceptJob,
    declineJob,
    isLoading
  } = useProviderStore();

  const loadBookings = useBookingStore(state => state.loadBookings);

  // Countdown timer for incoming request
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    // Initial load
    loadProviderState();
    loadBookings();
  }, []);

  // Simulation: Trigger incoming request if online, has no active job, and no current request
  useEffect(() => {
    let mockRequestTimeout: any;

    if (isOnline && !activeJob && !incomingRequest) {
      mockRequestTimeout = setTimeout(() => {
        // Create a mock incoming booking request
        const mockJobRequest = {
          id: `b-req-${Math.random().toString(36).substr(2, 9)}`,
          customerId: 'customer-u2',
          providerId: 'p1',
          providerName: 'Carlos Mendoza',
          providerAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150',
          category: 'Plumbing',
          status: 'pending' as const,
          date: '2026-07-03',
          time: '04:30 PM',
          address: '789 Haight St, San Francisco, CA',
          subtotal: 130.0,
          tax: 10.4,
          serviceFee: 5.0,
          total: 145.4,
          instructions: 'Drain clogged in the utility closet. Needs urgent inspection.',
          createdAt: new Date().toISOString()
        };
        
        setIncomingRequest(mockJobRequest);
        setTimer(30); // Reset timer to 30s
      }, 5000); // Trigger after 5 seconds online
    }

    return () => {
      clearTimeout(mockRequestTimeout);
    };
  }, [isOnline, activeJob, incomingRequest]);

  // Countdown Timer Logic
  useEffect(() => {
    let interval: any;
    if (incomingRequest) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            declineJob(); // Decline automatically on timeout
            Alert.alert('Request Expired', 'The job request timed out.');
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [incomingRequest]);

  const handleAccept = async () => {
    if (!incomingRequest) return;
    const reqId = incomingRequest.id;
    // Inject the incoming request to booking list first so provider can accept it
    const bookingStore = useBookingStore.getState();
    bookingStore.bookings = [incomingRequest, ...bookingStore.bookings];
    
    await acceptJob(reqId);
    router.push('/dashboard/active-job' as any);
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* Header */}
      <View className="px-6 py-4 flex-row justify-between items-center border-b border-neutral-100 dark:border-neutral-800">
        <View>
          <Text variant="h2" className="font-bold">Provider Portal</Text>
          <Text className="text-xs text-neutral-400 mt-0.5">Manage your orders and earnings</Text>
        </View>
        <View className="flex-row items-center">
          <Text className={`text-sm font-semibold mr-2 ${isOnline ? 'text-primary' : 'text-neutral-400'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </Text>
          <Switch
            value={isOnline}
            onValueChange={toggleOnline}
            trackColor={{ false: '#D1D5DB', true: '#9cf2e8' }}
            thumbColor={isOnline ? '#0F766E' : '#F3F4F6'}
          />
        </View>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0F766E" />
        </View>
      ) : (
        <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
          {/* Earnings Quick Summary Card */}
          <Card className="bg-primary/5 dark:bg-primary-dark/10 p-5 mb-6 border border-primary/10">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-xs text-primary font-bold uppercase tracking-wider">Total Earnings</Text>
                <Text variant="h1" className="text-3xl font-extrabold mt-1 text-primary">
                  ${totalEarnings.toFixed(2)}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => router.push('/earnings' as any)}
                className="flex-row items-center bg-primary/10 px-4 py-2 rounded-xl"
              >
                <Text className="text-xs font-semibold text-primary">Details</Text>
                <ChevronRight size={14} color="#0F766E" className="ml-1" />
              </TouchableOpacity>
            </View>
          </Card>

          {/* Active Job Block */}
          {activeJob ? (
            <View className="mb-6">
              <Text variant="h3" className="font-bold mb-3">Active Job</Text>
              <TouchableOpacity
                onPress={() => router.push('/dashboard/active-job' as any)}
                activeOpacity={0.9}
              >
                <Card className="border border-primary border-l-4 p-5 flex-row justify-between items-center">
                  <View className="flex-1">
                    <View className="flex-row items-center mb-2">
                      <Badge label="Active" type="primary" />
                      <Text className="text-xs text-neutral-400 ml-2 font-medium">
                        Scheduled today at {activeJob.time}
                      </Text>
                    </View>
                    <Text variant="h3" className="font-bold">{activeJob.address.split(',')[0]}</Text>
                    <Text className="text-xs text-neutral-500 font-medium mt-1">{activeJob.category} service</Text>
                  </View>
                  <ChevronRight size={24} color="#0F766E" />
                </Card>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Incoming Request Alert Panel (when not busy) */}
          {incomingRequest && !activeJob ? (
            <Card className="bg-amber-50 dark:bg-amber-950/20 border-2 border-accent p-6 mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <View className="flex-row items-center">
                  <Bell size={20} color="#F59E0B" className="animate-bounce" />
                  <Text className="font-bold text-accent text-base ml-2">New Job Request!</Text>
                </View>
                
                <View className="bg-accent/10 px-3 py-1 rounded-full flex-row items-center">
                  <Clock size={12} color="#F59E0B" />
                  <Text className="text-xs font-bold text-accent ml-1">{timer}s left</Text>
                </View>
              </View>

              <Text variant="h3" className="font-bold text-neutral-800 dark:text-neutral-100 mb-2">
                {incomingRequest.category} Booking
              </Text>

              <View className="space-y-3 mb-6 border-b border-amber-100 dark:border-amber-950 pb-4">
                <View className="flex-row items-center">
                  <MapPin size={14} color="#9CA3AF" />
                  <Text className="text-xs text-neutral-600 dark:text-neutral-400 ml-2" numberOfLines={1}>
                    {incomingRequest.address}
                  </Text>
                </View>

                <View className="flex-row items-center mt-1">
                  <DollarSign size={14} color="#9CA3AF" />
                  <Text className="text-xs text-neutral-600 dark:text-neutral-400 ml-2">
                    Est. Payout: <Text className="font-bold text-neutral-800 dark:text-neutral-100">${incomingRequest.subtotal.toFixed(2)}</Text>
                  </Text>
                </View>

                {incomingRequest.instructions ? (
                  <View className="mt-2 bg-white/50 dark:bg-neutral-800/50 p-3 rounded-xl">
                    <Text className="text-xs text-neutral-500 italic font-inter">
                      "{incomingRequest.instructions}"
                    </Text>
                  </View>
                ) : null}
              </View>

              <View className="flex-row space-x-4">
                <Button
                  label="Decline"
                  variant="secondary"
                  onPress={declineJob}
                  className="flex-1 mr-2"
                />
                
                <Button
                  label="Accept Job"
                  variant="primary"
                  onPress={handleAccept}
                  className="flex-1 bg-accent hover:bg-accent-dark"
                />
              </View>
            </Card>
          ) : null}

          {/* Searching / Offline Indicators */}
          {!activeJob && !incomingRequest ? (
            <View className="items-center justify-center py-20 px-6">
              {isOnline ? (
                <>
                  <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center mb-6">
                    <Clock size={32} color="#0F766E" className="animate-spin" />
                  </View>
                  <Text variant="h3" className="font-bold text-center mb-2">Searching for Jobs...</Text>
                  <Text className="text-sm text-neutral-400 text-center max-w-[250px]">
                    Keep the app open and stay online to receive nearby service requests.
                  </Text>
                </>
              ) : (
                <>
                  <View className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 items-center justify-center mb-6">
                    <User size={32} color="#9CA3AF" />
                  </View>
                  <Text variant="h3" className="font-bold text-center mb-2">You are Offline</Text>
                  <Text className="text-sm text-neutral-400 text-center max-w-[250px]">
                    Go online using the switch at the top right to start receiving client jobs.
                  </Text>
                </>
              )}
            </View>
          ) : null}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
