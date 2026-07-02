import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { View, Image, TouchableOpacity, ScrollView} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../../store/useAuthStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { LogOut, ChevronRight, User, Shield, CreditCard, HelpCircle } from 'lucide-react-native';

export default function CustomerProfile() {
  const { user, signOut } = useAuthStore();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    // Redirects to onboarding/login automatically via index.tsx
  };

  const menuItems = [
    { id: 'm1', title: 'Edit Account Info', icon: User, details: 'Name, email, phone number' },
    { id: 'm2', title: 'Payment Methods', icon: CreditCard, details: 'Stripe cards, apple pay' },
    { id: 'm3', title: 'Security & Privacy', icon: Shield, details: 'Passcodes, active sessions' },
    { id: 'm4', title: 'Help & Support', icon: HelpCircle, details: 'FAQ, contact customer service' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* Header */}
      <View className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
        <Text variant="h2" className="font-bold">My Profile</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <Card className="flex-row items-center p-5 mb-6 border border-neutral-100 dark:border-neutral-800">
          <Image
            source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}
            className="w-16 h-16 rounded-full mr-4"
          />
          <View className="flex-1">
            <Text variant="h3" className="font-bold text-neutral-dark dark:text-neutral-light">
              {user?.name || 'Guest User'}
            </Text>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              {user?.email || 'guest@tapserve.com'}
            </Text>
            <Text className="text-[10px] uppercase font-bold text-primary tracking-wider mt-1.5">
              Customer Account
            </Text>
          </View>
        </Card>

        {/* Menu Items */}
        <View className="mb-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                className="flex-row items-center justify-between py-4 border-b border-neutral-100 dark:border-neutral-800"
                activeOpacity={0.7}
              >
                <View className="flex-row items-center">
                  <View className="w-10 h-10 rounded-xl bg-neutral-light dark:bg-neutral-800 items-center justify-center mr-4">
                    <Icon size={20} color="#0F766E" />
                  </View>
                  <View>
                    <Text className="font-semibold text-base text-neutral-dark dark:text-neutral-light">
                      {item.title}
                    </Text>
                    <Text className="text-xs text-neutral-400 mt-0.5">
                      {item.details}
                    </Text>
                  </View>
                </View>
                <ChevronRight size={18} color="#9CA3AF" />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Logout Button */}
        <Button
          label="Sign Out"
          variant="outline"
          leftIcon={<LogOut size={18} color="#0F766E" />}
          onPress={handleSignOut}
          className="mb-10"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
