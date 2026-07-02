import { create } from 'zustand';
import { Booking } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useBookingStore } from './useBookingStore';

interface EarningLog {
  id: string;
  bookingId: string;
  customerName: string;
  amount: number;
  date: string;
  category: string;
}

interface ProviderState {
  isOnline: boolean;
  incomingRequest: Booking | null;
  activeJob: Booking | null;
  earnings: EarningLog[];
  totalEarnings: number;
  isLoading: boolean;
  
  toggleOnline: () => void;
  setIncomingRequest: (booking: Booking | null) => void;
  loadProviderState: () => Promise<void>;
  acceptJob: (bookingId: string) => Promise<void>;
  declineJob: () => void;
  startJob: (bookingId: string) => Promise<void>;
  completeJob: (bookingId: string) => Promise<void>;
}

const ONLINE_KEY = '@tapserve_provider_online';
const EARNINGS_KEY = '@tapserve_provider_earnings';
const ACTIVE_JOB_KEY = '@tapserve_provider_active_job';

export const useProviderStore = create<ProviderState>((set, get) => ({
  isOnline: false,
  incomingRequest: null,
  activeJob: null,
  earnings: [],
  totalEarnings: 0,
  isLoading: false,

  toggleOnline: async () => {
    const nextState = !get().isOnline;
    set({ isOnline: nextState });
    await AsyncStorage.setItem(ONLINE_KEY, JSON.stringify(nextState));
  },

  setIncomingRequest: (booking) => {
    set({ incomingRequest: booking });
  },

  loadProviderState: async () => {
    set({ isLoading: true });
    try {
      // Load online status
      const onlineVal = await AsyncStorage.getItem(ONLINE_KEY);
      if (onlineVal !== null) {
        set({ isOnline: JSON.parse(onlineVal) });
      }

      // Load active job
      const activeJobVal = await AsyncStorage.getItem(ACTIVE_JOB_KEY);
      if (activeJobVal) {
        set({ activeJob: JSON.parse(activeJobVal) });
      }

      // Load earnings logs
      const earningsVal = await AsyncStorage.getItem(EARNINGS_KEY);
      if (earningsVal) {
        const logs: EarningLog[] = JSON.parse(earningsVal);
        const sum = logs.reduce((acc, log) => acc + log.amount, 0);
        set({ earnings: logs, totalEarnings: sum });
      } else {
        // Seed default earnings
        const seedEarnings: EarningLog[] = [
          { id: 'e1', bookingId: 'b1', customerName: 'Sarah Jenkins', amount: 130.0, date: '2026-06-25', category: 'Plumbing' },
          { id: 'e2', bookingId: 'b0', customerName: 'John Doe', amount: 95.0, date: '2026-06-20', category: 'Plumbing' }
        ];
        await AsyncStorage.setItem(EARNINGS_KEY, JSON.stringify(seedEarnings));
        const sum = seedEarnings.reduce((acc, log) => acc + log.amount, 0);
        set({ earnings: seedEarnings, totalEarnings: sum });
      }
    } catch (e) {
      console.error('Failed to load provider state', e);
    } finally {
      set({ isLoading: false });
    }
  },

  acceptJob: async (bookingId) => {
    try {
      const bookingStore = useBookingStore.getState();
      await bookingStore.updateBookingStatus(bookingId, 'accepted');
      
      // Reload booking to get updated info
      const acceptedBooking = bookingStore.bookings.find(b => b.id === bookingId);
      if (acceptedBooking) {
        set({ activeJob: acceptedBooking, incomingRequest: null });
        await AsyncStorage.setItem(ACTIVE_JOB_KEY, JSON.stringify(acceptedBooking));
      }
    } catch (e) {
      console.error('Failed to accept job', e);
    }
  },

  declineJob: () => {
    set({ incomingRequest: null });
  },

  startJob: async (bookingId) => {
    try {
      const bookingStore = useBookingStore.getState();
      await bookingStore.updateBookingStatus(bookingId, 'in_progress');
      
      const updatedJob = bookingStore.bookings.find(b => b.id === bookingId);
      if (updatedJob) {
        set({ activeJob: updatedJob });
        await AsyncStorage.setItem(ACTIVE_JOB_KEY, JSON.stringify(updatedJob));
      }
    } catch (e) {
      console.error('Failed to start job', e);
    }
  },

  completeJob: async (bookingId) => {
    try {
      const bookingStore = useBookingStore.getState();
      await bookingStore.updateBookingStatus(bookingId, 'completed');

      const finishedJob = bookingStore.bookings.find(b => b.id === bookingId);
      if (finishedJob) {
        // Log earnings
        const newEarning: EarningLog = {
          id: `e-${Math.random().toString(36).substr(2, 9)}`,
          bookingId: finishedJob.id,
          customerName: 'Customer', // In a real app, query customer profile
          amount: finishedJob.subtotal, // Provider gets subtotal, service fee goes to platform
          date: new Date().toISOString().split('T')[0],
          category: finishedJob.category,
        };

        const updatedLogs = [newEarning, ...get().earnings];
        const newSum = updatedLogs.reduce((acc, log) => acc + log.amount, 0);

        set({
          earnings: updatedLogs,
          totalEarnings: newSum,
          activeJob: null
        });

        await AsyncStorage.setItem(EARNINGS_KEY, JSON.stringify(updatedLogs));
        await AsyncStorage.removeItem(ACTIVE_JOB_KEY);
      }
    } catch (e) {
      console.error('Failed to complete job', e);
    }
  },
}));
