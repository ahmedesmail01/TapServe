import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { View, ScrollView, Image, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import ProviderMap from '../../../components/ProviderMap';
import { useProviderStore } from '../../../store/useProviderStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { ChevronLeft, MapPin, Phone, MessageSquare, AlertCircle, Play, CheckCircle } from 'lucide-react-native';

const CUSTOMER_LOCATION = {
  latitude: 37.7749,
  longitude: -122.4194,
};

export default function ActiveJobScreen() {
  const router = useRouter();
  const { activeJob, startJob, completeJob } = useProviderStore();

  if (!activeJob) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text variant="h2" className="font-bold">No Active Job</Text>
        <Text className="text-sm text-neutral-500 mt-2">You don't have an ongoing service order.</Text>
        <Button label="Go back to Dashboard" onPress={() => router.replace('/dashboard' as any)} className="mt-4" />
      </SafeAreaView>
    );
  }

  const handleNextStep = async () => {
    if (activeJob.status === 'accepted') {
      await startJob(activeJob.id);
    } else if (activeJob.status === 'in_progress') {
      await completeJob(activeJob.id);
      router.replace('/dashboard' as any);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-100 dark:bg-neutral-dark">
      {/* Custom Header overlay */}
      <View className="absolute top-12 left-6 right-6 z-10 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-md items-center justify-center"
        >
          <ChevronLeft size={24} color="#0F766E" />
        </TouchableOpacity>
        
        <Card className="flex-1 ml-4 py-3 px-4 flex-row items-center justify-center bg-white/95 dark:bg-neutral-900/95 shadow-md">
          <Text className="font-bold text-sm text-primary uppercase">Active Order</Text>
        </Card>
      </View>

      {/* Map representing customer route */}
      <ProviderMap customerLocation={CUSTOMER_LOCATION} address={activeJob.address} />

      {/* Bottom Sheet Details Drawer */}
      <View className="absolute bottom-6 left-6 right-6">
        <Card className="bg-white/95 dark:bg-neutral-900/95 shadow-xl p-5">
          <View className="flex-row justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
            <View>
              <Text className="text-[10px] text-neutral-400 uppercase font-semibold">Client Name</Text>
              <Text variant="h3" className="font-bold">John Doe</Text>
            </View>
            <Badge
              label={activeJob.status === 'accepted' ? 'Accepted' : 'In Progress'}
              type={activeJob.status === 'accepted' ? 'info' : 'warning'}
            />
          </View>

          {/* Location & Instructions info */}
          <View className="mb-4">
            <View className="flex-row items-center mb-2">
              <MapPin size={16} color="#9CA3AF" />
              <Text className="text-sm font-semibold ml-2 flex-1" numberOfLines={1}>{activeJob.address}</Text>
            </View>
            {activeJob.instructions && (
              <View className="flex-row items-start bg-neutral-light/55 dark:bg-neutral-800/55 p-3 rounded-xl mt-2">
                <AlertCircle size={16} color="#0F766E" className="mt-0.5" />
                <Text className="text-xs text-neutral-500 italic ml-2 flex-1 font-inter">
                  "{activeJob.instructions}"
                </Text>
              </View>
            )}
          </View>

          {/* Client Interactions */}
          <View className="flex-row justify-between items-center border-t border-neutral-100 dark:border-neutral-800 pt-4 mb-4">
            <View>
              <Text className="text-[10px] text-neutral-400 uppercase font-semibold">Job Payout</Text>
              <Text className="text-xl font-bold text-primary">${activeJob.subtotal.toFixed(2)}</Text>
            </View>

            <View className="flex-row space-x-3">
              <TouchableOpacity className="w-10 h-10 rounded-full bg-neutral-light dark:bg-neutral-800 items-center justify-center mr-2 border border-neutral-200/50">
                <Phone size={18} color="#0F766E" />
              </TouchableOpacity>

              {/* Chat Redirect */}
              <TouchableOpacity
                onPress={() => router.push({
                  pathname: '/bookings/chat/[id]' as any,
                  params: { id: activeJob.id }
                })}
                className="w-10 h-10 rounded-full bg-primary items-center justify-center"
              >
                <MessageSquare size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Action lifecycle button */}
          <Button
            label={activeJob.status === 'accepted' ? 'Start Job' : 'Complete Service'}
            variant={activeJob.status === 'accepted' ? 'accent' : 'primary'}
            leftIcon={activeJob.status === 'accepted' ? <Play size={18} color="#FFFFFF" /> : <CheckCircle size={18} color="#FFFFFF" />}
            onPress={handleNextStep}
          />
        </Card>
      </View>
    </SafeAreaView>
  );
}
