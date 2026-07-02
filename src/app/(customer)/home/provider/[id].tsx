import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { View, ScrollView, Image, TouchableOpacity} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MOCK_PROVIDERS } from '../../../../lib/mockData';
import { Text } from '../../../../components/ui/Text';
import { Card } from '../../../../components/ui/Card';
import { Button } from '../../../../components/ui/Button';
import { Star, MapPin, ChevronLeft, Calendar } from 'lucide-react-native';

export default function ProviderProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const provider = MOCK_PROVIDERS.find((p) => p.id === id);

  if (!provider) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text>Provider not found.</Text>
        <Button label="Go Back" onPress={() => router.back()} className="mt-4" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Custom Header for Back Navigation */}
        <View className="flex-row items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft size={24} color="#0F766E" />
          </TouchableOpacity>
          <Text variant="h2" className="font-bold text-center">Provider Profile</Text>
          <View className="w-10" /> {/* Spacer */}
        </View>

        {/* Profile Card */}
        <View className="items-center px-6 py-8 bg-neutral-light/30 dark:bg-neutral-800/10">
          <Image
            source={{ uri: provider.avatar }}
            className="w-32 h-32 rounded-full border-4 border-white dark:border-neutral-900 shadow-sm mb-4"
          />
          <Text variant="h1" className="font-bold mb-1 text-center">
            {provider.name}
          </Text>
          <Text className="text-primary font-semibold text-base mb-3">
            {provider.category}
          </Text>
          
          <View className="flex-row items-center justify-center space-x-6">
            <View className="items-center px-4 border-r border-neutral-200 dark:border-neutral-800">
              <View className="flex-row items-center">
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Text className="text-base font-bold ml-1">{provider.rating.toFixed(1)}</Text>
              </View>
              <Text className="text-xs text-neutral-500 mt-1">({provider.ratingCount} reviews)</Text>
            </View>

            <View className="items-center px-4 border-r border-neutral-200 dark:border-neutral-800">
              <Text className="text-base font-bold">${provider.hourlyRate}/hr</Text>
              <Text className="text-xs text-neutral-500 mt-1">Rate</Text>
            </View>

            <View className="items-center px-4">
              <View className="flex-row items-center justify-center">
                <MapPin size={16} color="#9CA3AF" />
                <Text className="text-base font-bold ml-1">{provider.distance}</Text>
              </View>
              <Text className="text-xs text-neutral-500 mt-1">miles away</Text>
            </View>
          </View>
        </View>

        {/* Bio */}
        <View className="px-6 py-6 border-b border-neutral-100 dark:border-neutral-800">
          <Text variant="h3" className="font-bold mb-3">About Me</Text>
          <Text className="text-base text-neutral-600 dark:text-neutral-400 leading-6 font-inter">
            {provider.bio}
          </Text>
        </View>

        {/* Reviews List */}
        <View className="px-6 py-6 mb-24">
          <Text variant="h3" className="font-bold mb-4">Reviews</Text>
          {provider.reviews.length === 0 ? (
            <Text className="text-neutral-500 dark:text-neutral-400">No reviews yet.</Text>
          ) : (
            provider.reviews.map((review) => (
              <Card key={review.id} className="mb-4 p-4 border border-neutral-100 dark:border-neutral-800">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="font-semibold text-base">{review.reviewerName}</Text>
                  <View className="flex-row items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        color={i < review.rating ? '#F59E0B' : '#E5E7EB'}
                        fill={i < review.rating ? '#F59E0B' : '#E5E7EB'}
                      />
                    ))}
                  </View>
                </View>
                <Text className="text-xs text-neutral-400 mb-2">{review.date}</Text>
                <Text className="text-neutral-600 dark:text-neutral-400 text-sm leading-5 font-inter">
                  "{review.comment}"
                </Text>
              </Card>
            ))
          )}
        </View>
      </ScrollView>

      {/* Booking CTA Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-neutral-dark border-t border-neutral-100 dark:border-neutral-800 px-6 py-4 flex-row items-center">
        <View className="mr-6">
          <Text className="text-xs text-neutral-400 uppercase font-semibold">Estimated cost</Text>
          <Text className="text-2xl font-bold text-neutral-dark dark:text-neutral-light">
            ${provider.hourlyRate * 2}+
          </Text>
        </View>
        
        <Button
          label="Book Now"
          variant="primary"
          leftIcon={<Calendar size={18} color="#FFFFFF" />}
          className="flex-1"
          onPress={() => router.push({
            pathname: '/home/book' as any,
            params: { providerId: provider.id }
          })}
        />
      </View>
    </SafeAreaView>
  );
}
