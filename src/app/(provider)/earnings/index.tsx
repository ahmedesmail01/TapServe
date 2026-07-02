import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect } from 'react';
import { View, ScrollView, FlatList} from 'react-native';
import { useProviderStore } from '../../../store/useProviderStore';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { DollarSign, Calendar, TrendingUp, Award } from 'lucide-react-native';

export default function EarningsScreen() {
  const { earnings, totalEarnings, loadProviderState } = useProviderStore();

  useEffect(() => {
    loadProviderState();
  }, []);

  const stats = [
    { id: 's1', label: 'Completed Jobs', value: earnings.length, icon: Award },
    { id: 's2', label: 'Average Payout', value: `$${earnings.length ? (totalEarnings / earnings.length).toFixed(0) : '0'}`, icon: TrendingUp },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      {/* Header */}
      <View className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
        <Text variant="h2" className="font-bold">Earnings & Payouts</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        {/* Earnings Display Banner */}
        <Card className="bg-primary/5 dark:bg-primary-dark/10 p-6 mb-6 border border-primary/10 items-center justify-center">
          <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mb-3">
            <DollarSign size={24} color="#0F766E" />
          </View>
          <Text className="text-xs text-primary font-bold uppercase tracking-wider">Total Platform Balance</Text>
          <Text variant="h1" className="text-4xl font-extrabold mt-1 text-primary">
            ${totalEarnings.toFixed(2)}
          </Text>
          <Text className="text-[10px] text-neutral-400 mt-2">Payouts are settled directly via Stripe Connect</Text>
        </Card>

        {/* Quick Stats Grid */}
        <View className="flex-row space-x-4 mb-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.id} className="flex-1 p-4 border border-neutral-100 dark:border-neutral-800 mr-4">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="text-xs text-neutral-400 font-semibold">{stat.label}</Text>
                  <Icon size={16} color="#0F766E" />
                </View>
                <Text variant="h2" className="font-extrabold text-neutral-dark dark:text-neutral-light">
                  {stat.value}
                </Text>
              </Card>
            );
          })}
        </View>

        {/* Transaction Logs */}
        <Text variant="h3" className="font-bold mb-4">Payout History</Text>
        
        {earnings.length === 0 ? (
          <Card className="items-center py-10">
            <Text className="text-neutral-500 dark:text-neutral-400 text-center font-medium">No payouts recorded yet.</Text>
          </Card>
        ) : (
          earnings.map((log) => (
            <Card key={log.id} className="mb-4 p-4 border border-neutral-100 dark:border-neutral-800 flex-row justify-between items-center">
              <View>
                <Text className="font-bold text-base text-neutral-dark dark:text-neutral-light">
                  {log.category} Service
                </Text>
                <Text className="text-xs text-neutral-400 mt-1">Client: {log.customerName}</Text>
                <View className="flex-row items-center mt-1.5">
                  <Calendar size={12} color="#9CA3AF" />
                  <Text className="text-[10px] text-neutral-400 ml-1">{log.date}</Text>
                </View>
              </View>
              
              <View className="items-end">
                <Text className="font-bold text-lg text-primary">+${log.amount.toFixed(2)}</Text>
                <Badge label="Settled" type="success" className="mt-1" />
              </View>
            </Card>
          ))
        )}
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
