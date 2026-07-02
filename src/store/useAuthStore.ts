import { create } from 'zustand';
import { User } from '../types';
import { supabase, IS_MOCK_MODE } from '../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  initialize: () => Promise<void>;
  signIn: (email: string, password: string, role?: 'customer' | 'provider') => Promise<void>;
  signUp: (email: string, password: string, name: string, role: 'customer' | 'provider') => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  initialize: async () => {
    set({ isLoading: true });
    try {
      if (IS_MOCK_MODE) {
        // Look up saved user in local storage
        const storedUser = await AsyncStorage.getItem('@tapserve_user');
        if (storedUser) {
          set({ user: JSON.parse(storedUser) });
        }
      } else {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          // Fetch user profile from public.profiles table
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (profile) {
            set({
              user: {
                id: session.user.id,
                email: session.user.email || '',
                name: profile.name || 'Anonymous',
                role: profile.role || 'customer',
                avatar: profile.avatar || undefined,
              },
            });
          }
        }
      }
    } catch (e: any) {
      console.error('Failed to restore auth session', e);
    } finally {
      set({ isLoading: false });
    }
  },

  signIn: async (email, password, role = 'customer') => {
    set({ isLoading: true, error: null });
    try {
      if (IS_MOCK_MODE) {
        // Mock validation
        if (!email.includes('@') || password.length < 6) {
          throw new Error('Invalid email or password must be at least 6 characters.');
        }
        const mockUser: User = {
          id: `u-${Math.random().toString(36).substr(2, 9)}`,
          email,
          name: email.split('@')[0],
          role,
          avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`,
        };
        await AsyncStorage.setItem('@tapserve_user', JSON.stringify(mockUser));
        set({ user: mockUser });
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data.user) throw new Error('User data is unavailable');

        // Fetch user profile from Supabase profiles table
        let { data: profile, error: profileErr } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (profileErr || !profile) {
          // Fallback/upsert if missing
          const { data: newProfile } = await supabase
            .from('profiles')
            .insert({ id: data.user.id, email, name: email.split('@')[0], role })
            .select()
            .single();
          profile = newProfile;
        }

        set({
          user: {
            id: data.user.id,
            email: data.user.email || '',
            name: profile.name,
            role: profile.role,
            avatar: profile.avatar || undefined,
          },
        });
      }
    } catch (err: any) {
      set({ error: err.message || 'An error occurred during sign in.' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  signUp: async (email, password, name, role) => {
    set({ isLoading: true, error: null });
    try {
      if (IS_MOCK_MODE) {
        if (!email.includes('@') || password.length < 6) {
          throw new Error('Invalid email or password must be at least 6 characters.');
        }
        const mockUser: User = {
          id: `u-${Math.random().toString(36).substr(2, 9)}`,
          email,
          name,
          role,
          avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`,
        };
        await AsyncStorage.setItem('@tapserve_user', JSON.stringify(mockUser));
        set({ user: mockUser });
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.user) throw new Error('Sign up failed.');

        // Insert metadata into public.profiles table
        const { error: profileErr } = await supabase.from('profiles').insert({
          id: data.user.id,
          email,
          name,
          role,
        });
        if (profileErr) throw profileErr;

        set({
          user: {
            id: data.user.id,
            email,
            name,
            role,
          },
        });
      }
    } catch (err: any) {
      set({ error: err.message || 'An error occurred during sign up.' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    set({ isLoading: true });
    try {
      if (IS_MOCK_MODE) {
        await AsyncStorage.removeItem('@tapserve_user');
      } else {
        await supabase.auth.signOut();
      }
      set({ user: null });
    } catch (err: any) {
      console.error('Sign out error', err);
    } finally {
      set({ isLoading: false });
    }
  },
}));
