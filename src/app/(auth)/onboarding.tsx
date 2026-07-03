import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, Image, Dimensions, TouchableOpacity, Text as RNText } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: 's1',
    title: 'Find Trusted Local Professionals',
    description: 'Book verified providers for plumbing, cleaning, electrical, gardening, and AC repair in seconds.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500', // Cleaning photo
  },
  {
    id: 's2',
    title: 'Instant Booking & Payment',
    description: 'Select your preferred time, calculate pricing transparently, and check out securely with Stripe.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=500', // Payment photo
  },
  {
    id: 's3',
    title: 'Real-Time Map Tracking',
    description: 'Watch your service provider travel to your address in real-time, with accurate estimated arrival times.',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500', // Map photo
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push('/(auth)/login');
    }
  };

  const handleSkip = () => {
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* ===== DIAGNOSTIC TEST ===== */}
      <View style={{ backgroundColor: 'red', padding: 16, margin: 8 }}>
        <RNText style={{ color: 'white', fontWeight: 'bold', fontSize: 14 }}>RED = inline styles work</RNText>
      </View>
      <View className="bg-green-500 p-4 m-2">
        <RNText className="text-white font-bold text-sm">GREEN = NativeWind className works</RNText>
      </View>
      {/* ===== END DIAGNOSTIC ===== */}
      {/* Skip Button */}
      <View className="items-end px-6 pt-2">
        {currentSlide < SLIDES.length - 1 && (
          <TouchableOpacity onPress={handleSkip}>
            <Text className="text-primary font-semibold text-base">Skip</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Slide Carousel (Simulated) */}
      <View className="flex-1 justify-center px-6">
        <View className="items-center mb-8">
          <Image
            source={{ uri: SLIDES[currentSlide].image }}
            className="w-72 h-72 rounded-3xl"
            resizeMode="cover"
          />
        </View>

        <Text variant="h1" className="text-center font-bold mb-4 text-neutral-dark dark:text-neutral-light">
          {SLIDES[currentSlide].title}
        </Text>
        
        <Text variant="body" className="text-center text-neutral-500 dark:text-neutral-400 px-4 leading-6">
          {SLIDES[currentSlide].description}
        </Text>
      </View>

      {/* Bottom Actions */}
      <View className="px-6 pb-10">
        {/* Indicators */}
        <View className="flex-row justify-center space-x-2 mb-8">
          {SLIDES.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentSlide ? 'w-6 bg-primary' : 'w-2 bg-neutral-200 dark:bg-neutral-800'
              }`}
            />
          ))}
        </View>

        {/* CTA Button */}
        <Button
          label={currentSlide === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          variant="primary"
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}
