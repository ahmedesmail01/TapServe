import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MOCK_PROVIDERS } from '../../../lib/mockData';
import { Text } from '../../../components/ui/Text';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { mockStripePayment } from '../../../lib/stripe';
import { useBookingStore } from '../../../store/useBookingStore';
import { ChevronLeft, CreditCard, Lock, Calendar, MapPin, AlertCircle } from 'lucide-react-native';

export default function Checkout() {
  const params = useLocalSearchParams<any>();
  const router = useRouter();
  const createBooking = useBookingStore((state) => state.createBooking);

  const provider = MOCK_PROVIDERS.find((p) => p.id === params.providerId);

  // Form State
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242'); // Stripe standard test card
  const [expiry, setExpiry] = useState('12/29');
  const [cvv, setCvv] = useState('123');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  if (!provider) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text>Booking details not found.</Text>
        <Button label="Go Back" onPress={() => router.back()} className="mt-4" />
      </SafeAreaView>
    );
  }

  const handlePayment = async () => {
    setPaymentError(null);
    setIsProcessing(true);

    try {
      // Step 1: Initialize Payment Sheet mock
      const initRes = await mockStripePayment.initPaymentSheet({
        amount: Math.round(parseFloat(params.total) * 100),
      });

      if (!initRes.success) {
        throw new Error(initRes.error || 'Failed to initialize payment.');
      }

      // Step 2: Show/present payment sheet
      const presentRes = await mockStripePayment.presentPaymentSheet();

      if (!presentRes.success) {
        throw new Error(presentRes.error || 'Payment failed.');
      }

      // Payment successful! Create booking in local database / state store
      const booking = await createBooking(
        provider,
        params.date,
        params.time,
        params.address,
        params.instructions,
        {
          subtotal: parseFloat(params.subtotal),
          tax: parseFloat(params.tax),
          serviceFee: parseFloat(params.serviceFee),
          total: parseFloat(params.total),
        }
      );

      // Navigate directly to Live Tracking screen, passing the new booking ID!
      router.replace({
        pathname: '/home/tracking' as any,
        params: { bookingId: booking.id },
      });

    } catch (e: any) {
      setPaymentError(e.message || 'Something went wrong during payment.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Custom Header */}
        <View className="flex-row items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
            <ChevronLeft size={24} color="#0F766E" />
          </TouchableOpacity>
          <Text variant="h2" className="font-bold text-center">Secure Payment</Text>
          <View className="w-10" />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 py-4">
          {/* Booking Overview Card */}
          <Card className="mb-6 p-5 border border-neutral-100 dark:border-neutral-800">
            <Text variant="h3" className="font-bold mb-3">Order Summary</Text>
            
            <View className="flex-row items-center mb-4">
              <CreditCard size={18} color="#0F766E" />
              <Text className="ml-2 text-base font-semibold">{provider.category} with {provider.name}</Text>
            </View>
            
            <View className="flex-row items-center mb-2">
              <Calendar size={14} color="#9CA3AF" />
              <Text className="ml-2 text-xs text-neutral-500">{params.date} at {params.time}</Text>
            </View>
            
            <View className="flex-row items-center">
              <MapPin size={14} color="#9CA3AF" />
              <Text className="ml-2 text-xs text-neutral-500" numberOfLines={1}>{params.address}</Text>
            </View>

            <View className="border-t border-neutral-100 dark:border-neutral-800 mt-4 pt-4 flex-row justify-between items-center">
              <Text className="font-bold text-base">Total Amount</Text>
              <Text className="font-bold text-lg text-primary">${params.total}</Text>
            </View>
          </Card>

          {/* Payment Card Forms */}
          <Text variant="h3" className="font-bold mb-4">Card Information</Text>

          {paymentError && (
            <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40 p-4 mb-4 flex-row items-center">
              <AlertCircle size={20} color="#EF4444" className="mr-3" />
              <Text className="text-red-800 dark:text-red-400 text-sm font-medium flex-1">{paymentError}</Text>
            </Card>
          )}

          <Input
            label="Card Number"
            value={cardNumber}
            onChangeText={setCardNumber}
            placeholder="0000 0000 0000 0000"
            keyboardType="number-pad"
            maxLength={19}
            leftIcon={<CreditCard size={20} color="#9CA3AF" />}
          />

          <View className="flex-row space-x-4 mb-8">
            <View className="flex-1 mr-4">
              <Input
                label="Expires"
                value={expiry}
                onChangeText={setExpiry}
                placeholder="MM/YY"
                keyboardType="number-pad"
                maxLength={5}
              />
            </View>
            <View className="flex-1">
              <Input
                label="CVV"
                value={cvv}
                onChangeText={setCvv}
                placeholder="123"
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
              />
            </View>
          </View>

          {/* Security details */}
          <View className="flex-row justify-center items-center px-4">
            <Lock size={14} color="#10B981" />
            <Text className="text-xs text-emerald-600 dark:text-emerald-400 ml-1.5 font-medium">
              Payments are simulated secure. Stripe test mode active.
            </Text>
          </View>
        </ScrollView>

        {/* Action Button */}
        <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-neutral-dark border-t border-neutral-100 dark:border-neutral-800 px-6 py-4">
          <Button
            label={isProcessing ? 'Processing Transaction...' : `Pay $${params.total}`}
            variant="primary"
            onPress={handlePayment}
            isLoading={isProcessing}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
