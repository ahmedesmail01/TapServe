import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { View, Image, TouchableOpacity, ScrollView} from 'react-native';
import { useAuthStore } from '../../../store/useAuthStore';
import { useProviderStore } from '../../../store/useProviderStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { LogOut, ChevronRight, User, Shield, Briefcase, DollarSign, HelpCircle } from 'lucide-react-native';

export default function ProviderProfile() {
  const { user, signOut } = useAuthStore();
  const { isOnline, toggleOnline } = useProviderStore();

  const handleSignOut = async () => {
    await signOut();
  };

  const menuItems = [
    { id: 'm1', title: 'Edit Provider Profile', icon: Briefcase, details: 'Bio, category, hourly rate settings' },
    { id: 'm2', title: 'Stripe Payout Config', icon: DollarSign, details: 'Bank details, express settlements' },
    { id: 'm3', title: 'Security Controls', icon: Shield, details: 'Manage authentication options' },
    { id: 'm4', title: 'Provider Support Desk', icon: HelpCircle, details: 'FAQs, contact admin help' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* Header */}
      <View className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
        <Text variant="h2" className="font-bold">My Profile</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Card className="flex-row items-center p-5 mb-6 border border-neutral-100 dark:border-neutral-800">
          <Image
            source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}
            className="w-16 h-16 rounded-full mr-4"
          />
          <View className="flex-1">
            <Text variant="h3" className="font-bold text-neutral-dark dark:text-neutral-light">
              {user?.name || 'Carlos Mendoza'}
            </Text>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              {user?.email || 'carlos@tapserve.com'}
            </Text>
            
            <View className="flex-row items-center mt-2">
              <View className={`w-2.5 h-2.5 rounded-full mr-1.5 ${isOnline ? 'bg-primary' : 'bg-neutral-300 dark:bg-neutral-600'}`} />
              <Text className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                {isOnline ? 'Active Online' : 'Offline / Inactive'}
              </Text>
            </View>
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

        {/* Sign Out Button */}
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
