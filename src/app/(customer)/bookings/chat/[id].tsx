import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect, useRef } from 'react';
import { View, ScrollView, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useChatStore } from '../../../../store/useChatStore';
import { useBookingStore } from '../../../../store/useBookingStore';
import { Text } from '../../../../components/ui/Text';
import { Button } from '../../../../components/ui/Button';
import { ChevronLeft, Send } from 'lucide-react-native';

export default function ChatScreen() {
  const { id: chatId } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  
  const { messages, loadMessages, sendMessage, isLoading } = useChatStore();
  const bookings = useBookingStore((state) => state.bookings);
  const booking = bookings.find((b) => b.id === chatId);

  const [input, setInput] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (chatId) {
      loadMessages(chatId);
    }
  }, [chatId]);

  // Scroll to bottom when message count changes
  const activeMessages = chatId ? messages[chatId] || [] : [];
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [activeMessages.length]);

  const handleSend = async () => {
    if (!input.trim() || !chatId) return;

    const textToSend = input.trim();
    setInput('');
    
    // Send message (Zustand store handles pushing to list + local replication reply)
    await sendMessage(chatId, 'customer-user-id', 'You', textToSend);
  };

  const getFormatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  if (!booking) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark items-center justify-center">
        <Text>Chat session not found.</Text>
        <Button label="Go Back" onPress={() => router.back()} className="mt-4" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-light/50 dark:bg-neutral-dark">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Custom Header with Profile Info */}
        <View className="flex-row items-center px-6 py-4 bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
            <ChevronLeft size={24} color="#0F766E" />
          </TouchableOpacity>
          
          <Image source={{ uri: booking.providerAvatar }} className="w-10 h-10 rounded-full mr-3" />
          <View className="flex-1">
            <Text className="font-bold text-base">{booking.providerName}</Text>
            <Text className="text-[10px] text-emerald-500 font-semibold">• Active Online</Text>
          </View>
        </View>

        {/* Messages Body */}
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-4 py-4"
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {activeMessages.map((msg) => {
            const isMe = msg.senderId === 'customer-user-id';
            
            return (
              <View
                key={msg.id}
                className={`flex-row mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                {!isMe && (
                  <Image
                    source={{ uri: booking.providerAvatar }}
                    className="w-8 h-8 rounded-full mr-2 self-end mb-1"
                  />
                )}
                
                <View className="max-w-[75%]">
                  <View
                    className={`px-4 py-3 rounded-2xl ${
                      isMe
                        ? 'bg-primary rounded-tr-none'
                        : 'bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 rounded-tl-none'
                    }`}
                  >
                    <Text className={`text-sm ${isMe ? 'text-white' : 'text-neutral-800 dark:text-neutral-100'} font-inter`}>
                      {msg.text}
                    </Text>
                  </View>
                  <Text className={`text-[10px] text-neutral-400 mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                    {getFormatTime(msg.timestamp)}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Input Bar */}
        <View className="p-4 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 flex-row items-center">
          <TextInput
            placeholder="Type your message..."
            placeholderTextColor="#9CA3AF"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={handleSend}
            className="flex-1 bg-neutral-light dark:bg-neutral-800 text-neutral-dark dark:text-neutral-light px-4 py-3 rounded-2xl h-12 mr-3 font-inter"
          />
          
          <TouchableOpacity
            onPress={handleSend}
            disabled={!input.trim()}
            className={`w-12 h-12 rounded-full items-center justify-center ${
              input.trim() ? 'bg-primary' : 'bg-neutral-200 dark:bg-neutral-800'
            }`}
          >
            <Send size={18} color={input.trim() ? '#FFFFFF' : '#9CA3AF'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
