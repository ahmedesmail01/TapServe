import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image, FlatList, TextInput} from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../../components/ui/Text';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { MOCK_PROVIDERS, SERVICE_CATEGORIES } from '../../../lib/mockData';
import { useAuthStore } from '../../../store/useAuthStore';
import { Star, MapPin, Search, Sparkles, Droplet, Zap, Leaf, Wind, ChevronRight } from 'lucide-react-native';

const iconMap: Record<string, React.ComponentType<any>> = {
  sparkles: Sparkles,
  droplet: Droplet,
  zap: Zap,
  flower: Leaf, // using Leaf for Gardening
  wind: Wind,
};

export default function Home() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter providers based on category and search query
  const filteredProviders = MOCK_PROVIDERS.filter((provider) => {
    const matchesCategory = selectedCategory
      ? provider.category.toLowerCase() === selectedCategory.toLowerCase()
      : true;
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderCategoryItem = ({ item }: { item: typeof SERVICE_CATEGORIES[0] }) => {
    const IconComponent = iconMap[item.icon] || Sparkles;
    const isSelected = selectedCategory === item.name;

    return (
      <TouchableOpacity
        className="mr-4 items-center"
        onPress={() => setSelectedCategory(isSelected ? null : item.name)}
      >
        <View
          className={`w-16 h-16 rounded-2xl items-center justify-center mb-2 shadow-sm ${
            isSelected ? 'bg-primary' : 'bg-neutral-light dark:bg-neutral-800'
          }`}
        >
          <IconComponent size={24} color={isSelected ? '#FFFFFF' : '#0F766E'} />
        </View>
        <Text className={`text-xs font-semibold ${isSelected ? 'text-primary' : 'text-neutral-500'}`}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header Block */}
        <View className="px-6 pt-4 pb-6 flex-row items-center justify-between">
          <View>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">Hello, 👋</Text>
            <Text variant="h2" className="font-bold text-neutral-dark dark:text-neutral-light">
              {user?.name || 'Guest User'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/profile' as any)}
            className="w-12 h-12 rounded-full overflow-hidden border border-neutral-100 dark:border-neutral-800"
          >
            <Image
              source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}
              className="w-full h-full"
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center bg-neutral-light dark:bg-neutral-800 px-4 rounded-2xl h-14 border border-neutral-100 dark:border-neutral-800">
            <Search size={20} color="#9CA3AF" className="mr-3" />
            <TextInput
              placeholder="Search services, providers..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 text-base text-neutral-dark dark:text-neutral-light h-full font-inter"
            />
          </View>
        </View>

        {/* Categories Section */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text variant="h3" className="font-bold">Categories</Text>
            {selectedCategory && (
              <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                <Text className="text-primary font-semibold text-sm">Clear Filter</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <FlatList
            data={SERVICE_CATEGORIES}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        </View>

        {/* Featured Providers Section */}
        <View className="px-6 pb-8">
          <Text variant="h3" className="font-bold mb-4">Nearby Providers</Text>
          
          {filteredProviders.length === 0 ? (
            <Card className="items-center py-10">
              <Text className="text-neutral-500 dark:text-neutral-400 text-center font-medium">
                No providers found. Try another search or filter.
              </Text>
            </Card>
          ) : (
            filteredProviders.map((provider) => (
              <TouchableOpacity
                key={provider.id}
                onPress={() => router.push({
                  pathname: '/home/provider/[id]' as any,
                  params: { id: provider.id }
                })}
                className="mb-4"
                activeOpacity={0.9}
              >
                <Card className="flex-row items-center p-4">
                  {/* Provider Photo */}
                  <Image
                    source={{ uri: provider.avatar }}
                    className="w-20 h-20 rounded-2xl mr-4"
                  />
                  
                  {/* Details */}
                  <View className="flex-1">
                    <View className="flex-row justify-between items-start mb-1">
                      <Text variant="h3" className="font-bold text-neutral-dark dark:text-neutral-light">
                        {provider.name}
                      </Text>
                      <View className="flex-row items-center">
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <Text className="text-xs font-bold ml-1 text-neutral-dark dark:text-neutral-light">
                          {provider.rating.toFixed(1)}
                        </Text>
                      </View>
                    </View>

                    <Text className="text-sm font-semibold text-primary mb-2">
                      {provider.category}
                    </Text>

                    <View className="flex-row items-center space-x-3">
                      <View className="flex-row items-center mr-3">
                        <MapPin size={12} color="#9CA3AF" />
                        <Text className="text-xs text-neutral-500 ml-1">
                          {provider.distance} miles away
                        </Text>
                      </View>
                      <Text className="text-xs font-bold text-neutral-dark dark:text-neutral-light">
                        ${provider.hourlyRate}/hr
                      </Text>
                    </View>
                  </View>
                  
                  <ChevronRight size={20} color="#9CA3AF" className="ml-2" />
                </Card>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
