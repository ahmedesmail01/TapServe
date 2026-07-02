import { create } from 'zustand';
import { Message } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ChatState {
  messages: Record<string, Message[]>; // chatId -> messages
  isLoading: boolean;
  loadMessages: (chatId: string) => Promise<void>;
  sendMessage: (chatId: string, senderId: string, senderName: string, text: string) => Promise<void>;
}

const STORAGE_KEY = '@tapserve_chat_messages';

export const useChatStore = create<ChatState>((set, get) => ({
  messages: {},
  isLoading: false,

  loadMessages: async (chatId) => {
    set({ isLoading: true });
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      let allMessages: Record<string, Message[]> = {};
      if (stored) {
        allMessages = JSON.parse(stored);
      }

      // Seed initial mock messages for a chat if empty
      if (!allMessages[chatId]) {
        allMessages[chatId] = [
          {
            id: 'm1',
            chatId,
            senderId: 'p1', // Provider
            senderName: 'Carlos Mendoza',
            text: 'Hello! Thanks for booking. Is there any detail I should know before I arrive?',
            timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
          },
          {
            id: 'm2',
            chatId,
            senderId: 'customer-user-id',
            senderName: 'You',
            text: 'Hi Carlos, the leak is under the sink in the master bathroom. Looking forward to your visit.',
            timestamp: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
          }
        ];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allMessages));
      }

      set({
        messages: {
          ...get().messages,
          [chatId]: allMessages[chatId],
        },
      });
    } catch (e) {
      console.error('Failed to load chat messages', e);
    } finally {
      set({ isLoading: false });
    }
  },

  sendMessage: async (chatId, senderId, senderName, text) => {
    try {
      const newMessage: Message = {
        id: `msg-${Math.random().toString(36).substr(2, 9)}`,
        chatId,
        senderId,
        senderName,
        text,
        timestamp: new Date().toISOString(),
      };

      const currentMessages = get().messages[chatId] || [];
      const updatedMessages = [...currentMessages, newMessage];

      // Update state
      set({
        messages: {
          ...get().messages,
          [chatId]: updatedMessages,
        },
      });

      // Persist
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      let allMessages: Record<string, Message[]> = {};
      if (stored) {
        allMessages = JSON.parse(stored);
      }
      allMessages[chatId] = updatedMessages;
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allMessages));

      // Simulate a mock reply from the provider after 2 seconds
      setTimeout(async () => {
        const isProvider = senderId === 'p1' || senderId.startsWith('p');
        const replySenderId = isProvider ? 'customer-user-id' : 'p1';
        const replySenderName = isProvider ? 'Customer' : 'Carlos Mendoza';
        const replyText = isProvider 
          ? "Great, I will prepare the area." 
          : "Understood, I am bringing my tool kit and will head over shortly!";

        const replyMessage: Message = {
          id: `msg-${Math.random().toString(36).substr(2, 9)}`,
          chatId,
          senderId: replySenderId,
          senderName: replySenderName,
          text: replyText,
          timestamp: new Date().toISOString(),
        };

        const currentMsgs = get().messages[chatId] || [];
        const withReply = [...currentMsgs, replyMessage];

        set({
          messages: {
            ...get().messages,
            [chatId]: withReply,
          },
        });

        // Persist reply
        const storedJson = await AsyncStorage.getItem(STORAGE_KEY);
        let allMsgs: Record<string, Message[]> = {};
        if (storedJson) {
          allMsgs = JSON.parse(storedJson);
        }
        allMsgs[chatId] = withReply;
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allMsgs));
      }, 2000);

    } catch (e) {
      console.error('Failed to send message', e);
    }
  },
}));
