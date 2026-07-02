import { create } from 'zustand';
import { Booking, Provider } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
let Notifications: any = null;
try {
  Notifications = require('expo-notifications');
} catch (e) {
  console.log('ℹ️ expo-notifications is not supported in this environment. Bypassing push notification APIs.');
}

interface BookingState {
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;
  loadBookings: () => Promise<void>;
  createBooking: (
    provider: Provider,
    date: string,
    time: string,
    address: string,
    instructions: string,
    pricing: { subtotal: number; tax: number; serviceFee: number; total: number }
  ) => Promise<Booking>;
  updateBookingStatus: (id: string, status: Booking['status']) => Promise<void>;
}

const STORAGE_KEY = '@tapserve_bookings';

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  isLoading: false,
  error: null,

  loadBookings: async () => {
    set({ isLoading: true });
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        set({ bookings: JSON.parse(stored) });
      } else {
        // Seed initial mock bookings
        const seedBookings: Booking[] = [
          {
            id: 'b1',
            customerId: 'u-1',
            providerId: 'p1',
            providerName: 'Carlos Mendoza',
            providerAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150',
            category: 'Plumbing',
            status: 'completed',
            date: '2026-06-25',
            time: '14:00',
            address: '123 Market St, San Francisco, CA',
            subtotal: 130,
            tax: 10.4,
            serviceFee: 5,
            total: 145.4,
            instructions: 'Fix kitchen sink leak',
            createdAt: '2026-06-24T10:00:00Z',
          },
          {
            id: 'b2',
            customerId: 'u-1',
            providerId: 'p2',
            providerName: 'Emily Chen',
            providerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
            category: 'Cleaning',
            status: 'accepted',
            date: '2026-07-04',
            time: '10:00',
            address: '456 Castro St, San Francisco, CA',
            subtotal: 80,
            tax: 6.4,
            serviceFee: 5,
            total: 91.4,
            instructions: 'Standard apartment cleaning, 2 hours',
            createdAt: '2026-07-02T15:30:00Z',
          }
        ];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seedBookings));
        set({ bookings: seedBookings });
      }
    } catch (e: any) {
      set({ error: e.message || 'Failed to load bookings' });
    } finally {
      set({ isLoading: false });
    }
  },

  createBooking: async (provider, date, time, address, instructions, pricing) => {
    set({ isLoading: true });
    try {
      const newBooking: Booking = {
        id: `b-${Math.random().toString(36).substr(2, 9)}`,
        customerId: 'customer-user-id', // Placeholder or use active user ID
        providerId: provider.id,
        providerName: provider.name,
        providerAvatar: provider.avatar,
        category: provider.category,
        status: 'pending',
        date,
        time,
        address,
        subtotal: pricing.subtotal,
        tax: pricing.tax,
        serviceFee: pricing.serviceFee,
        total: pricing.total,
        instructions: instructions || undefined,
        createdAt: new Date().toISOString(),
      };

      const updated = [newBooking, ...get().bookings];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      set({ bookings: updated });

      // Trigger local notification
      try {
        if (Notifications) {
          await Notifications.scheduleNotificationAsync({
            content: {
              title: '🎉 Booking Requested!',
              body: `Your booking request for ${provider.name} (${provider.category}) has been submitted.`,
              data: { bookingId: newBooking.id },
            },
            trigger: null,
          });
        }
      } catch (err) {
        console.warn('Notifications permission or setup is missing/not active.', err);
      }

      return newBooking;
    } catch (e: any) {
      set({ error: e.message || 'Failed to create booking' });
      throw e;
    } finally {
      set({ isLoading: false });
    }
  },

  updateBookingStatus: async (id, status) => {
    set({ isLoading: true });
    try {
      const updated = get().bookings.map((b) => {
        if (b.id === id) {
          const updatedBooking = { ...b, status };
          
          // Trigger local notification for status change
          let notificationTitle = 'Job Status Updated';
          let notificationBody = `Your job status with ${b.providerName} is now ${status}.`;

          if (status === 'accepted') {
            notificationTitle = '✅ Job Accepted!';
            notificationBody = `${b.providerName} has accepted your ${b.category} request and is preparing.`;
          } else if (status === 'in_progress') {
            notificationTitle = '🚗 Provider Arrived!';
            notificationBody = `${b.providerName} has started working on your ${b.category} job.`;
          } else if (status === 'completed') {
            notificationTitle = '🙌 Job Completed!';
            notificationBody = `Your ${b.category} job is complete. Please rate your experience!`;
          }

          if (Notifications) {
            Notifications.scheduleNotificationAsync({
              content: {
                title: notificationTitle,
                body: notificationBody,
                data: { bookingId: id, status },
              },
              trigger: null,
            }).catch((err: any) => console.log('Notification error: ', err));
          }

          return updatedBooking;
        }
        return b;
      });

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      set({ bookings: updated });
    } catch (e: any) {
      set({ error: e.message || 'Failed to update booking status' });
    } finally {
      set({ isLoading: false });
    }
  },
}));
