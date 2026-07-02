import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MOCK_PROVIDERS } from '../../../lib/mockData';
import { Text } from '../../../components/ui/Text';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { ChevronLeft, Info } from 'lucide-react-native';

export default function BookService() {
  const { providerId } = useLocalSearchParams<{ providerId: string }>();
  const router = useRouter();

  const provider = MOCK_PROVIDERS.find((p) => p.id === providerId);

  // Form State
  const [date, setDate] = useState('2026-07-04');
  const [time, setTime] = useState('10:00 AM');
  const [address, setAddress] = useState('456 Castro St, San Francisco, CA');
  const [hours, setHours] = useState(2); // Minimum 2 hours
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!provider) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text>Provider not found.</Text>
        <Button label="Go Back" onPress={() => router.back()} className="mt-4" />
      </SafeAreaView>
    );
  }

  // Price calculations
  const subtotal = provider.hourlyRate * hours;
  const tax = parseFloat((subtotal * 0.08).toFixed(2));
  const serviceFee = 5.0;
  const total = parseFloat((subtotal + tax + serviceFee).toFixed(2));

  const handleContinue = () => {
    setError(null);
    if (!date || !time || !address) {
      setError('Please fill in Date, Time, and Address.');
      return;
    }

    // Go to mock Stripe checkout screen passing booking details in parameters
    router.push({
      pathname: '/home/checkout' as any,
      params: {
        providerId: provider.id,
        date,
        time,
        address,
        instructions,
        hours,
        subtotal,
        tax,
        serviceFee,
        total,
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-row items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft size={24} color="#0F766E" />
          </TouchableOpacity>
          <Text variant="h2" className="font-bold text-center">Book Service</Text>
          <View className="w-10" />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
          <Text variant="h3" className="font-bold mb-4">Service Details</Text>
          
          {error && (
            <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40 p-4 mb-4">
              <Text className="text-red-800 dark:text-red-400 text-sm font-medium">{error}</Text>
            </Card>
          )}

          {/* Form Fields */}
          <Input
            label="Service Date"
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
          />

          <Input
            label="Service Time"
            value={time}
            onChangeText={setTime}
            placeholder="e.g. 10:00 AM"
          />

          <Input
            label="Service Address"
            value={address}
            onChangeText={setAddress}
            placeholder="Enter job location"
          />

          {/* Duration Selector */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2">
              Estimate Duration (Hours)
            </Text>
            <View className="flex-row items-center space-x-4 bg-neutral-light dark:bg-neutral-800 rounded-2xl p-2 w-40 justify-between">
              <TouchableOpacity
                onPress={() => setHours(Math.max(1, hours - 1))}
                className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 items-center justify-center shadow-sm"
              >
                <Text className="font-bold text-lg text-primary">-</Text>
              </TouchableOpacity>
              <Text variant="h3" className="font-bold">{hours}</Text>
              <TouchableOpacity
                onPress={() => setHours(hours + 1)}
                className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 items-center justify-center shadow-sm"
              >
                <Text className="font-bold text-lg text-primary">+</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row items-center mt-2 px-1">
              <Info size={12} color="#9CA3AF" />
              <Text className="text-xs text-neutral-400 ml-1">Minimum booking duration is 1 hour.</Text>
            </View>
          </View>

          <Input
            label="Special Instructions (Optional)"
            value={instructions}
            onChangeText={setInstructions}
            placeholder="Describe details like gate codes, pet info..."
            multiline
            numberOfLines={3}
            style={{ height: 100, textAlignVertical: 'top', paddingTop: 12 }}
          />

          {/* Price Calculations Card */}
          <Card className="mt-4 mb-24 border border-neutral-100 dark:border-neutral-800 p-5">
            <Text variant="h3" className="font-bold mb-4 text-neutral-dark dark:text-neutral-light">Price Summary</Text>
            
            <View className="flex-row justify-between mb-2">
              <Text className="text-neutral-500">Hourly Rate</Text>
              <Text className="font-medium">${provider.hourlyRate}/hr</Text>
            </View>
            
            <View className="flex-row justify-between mb-2">
              <Text className="text-neutral-500">Subtotal ({hours} hrs)</Text>
              <Text className="font-medium">${subtotal.toFixed(2)}</Text>
            </View>
            
            <View className="flex-row justify-between mb-2">
              <Text className="text-neutral-500">Tax (8%)</Text>
              <Text className="font-medium">${tax.toFixed(2)}</Text>
            </View>
            
            <View className="flex-row justify-between mb-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <Text className="text-neutral-500">Platform Service Fee</Text>
              <Text className="font-medium">${serviceFee.toFixed(2)}</Text>
            </View>
            
            <View className="flex-row justify-between items-center">
              <Text className="font-bold text-lg">Total Amount</Text>
              <Text className="font-bold text-xl text-primary">${total.toFixed(2)}</Text>
            </View>
          </Card>
        </ScrollView>

        {/* CTA Continue */}
        <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-neutral-dark border-t border-neutral-100 dark:border-neutral-800 px-6 py-4">
          <Button
            label="Continue to Payment"
            variant="accent"
            onPress={handleContinue}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
