import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuthStore } from '../../store/useAuthStore';
import { Text } from '../../components/ui/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Mail, Lock, User, AlertTriangle } from 'lucide-react-native';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'provider'>('customer');
  const [localError, setLocalError] = useState<string | null>(null);

  const { signUp, isLoading, error, clearError } = useAuthStore();
  const router = useRouter();

  const handleSignup = async () => {
    setLocalError(null);
    clearError();

    if (!name || !email || !password) {
      setLocalError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    try {
      await signUp(email, password, name, role);
      // AuthStore updates user which redirects automatically in index.tsx
    } catch (e) {
      // Error handled by store
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-dark">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-6">
          <View className="flex-1 justify-center">
            {/* Header */}
            <View className="mb-6">
              <Text variant="h1" className="font-bold text-primary mb-2">Create Account</Text>
              <Text variant="body" className="text-neutral-500 dark:text-neutral-400">
                Join TapServe to book or provide services locally
              </Text>
            </View>

            {/* Error alerts */}
            {(error || localError) && (
              <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40 p-4 mb-6 flex-row items-center">
                <AlertTriangle size={20} color="#EF4444" className="mr-3" />
                <Text className="text-red-800 dark:text-red-400 text-sm flex-1 font-medium">
                  {localError || error}
                </Text>
              </Card>
            )}

            {/* Role Selection Tabs */}
            <View className="flex-row bg-neutral-light dark:bg-neutral-800 rounded-2xl p-1.5 mb-6">
              <TouchableOpacity
                className={`flex-1 py-3 rounded-xl items-center ${
                  role === 'customer' ? 'bg-primary' : ''
                }`}
                onPress={() => setRole('customer')}
              >
                <Text className={`font-semibold ${role === 'customer' ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'}`}>
                  Customer
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                className={`flex-1 py-3 rounded-xl items-center ${
                  role === 'provider' ? 'bg-primary' : ''
                }`}
                onPress={() => setRole('provider')}
              >
                <Text className={`font-semibold ${role === 'provider' ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'}`}>
                  Provider
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Fields */}
            <Input
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              leftIcon={<User size={20} color="#9CA3AF" />}
            />

            <Input
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Mail size={20} color="#9CA3AF" />}
            />

            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password (min 6 characters)"
              secureTextEntry
              autoCapitalize="none"
              leftIcon={<Lock size={20} color="#9CA3AF" />}
            />

            {/* Register button */}
            <Button
              label={isLoading ? 'Creating Account...' : 'Sign Up'}
              variant="primary"
              onPress={handleSignup}
              isLoading={isLoading}
              className="mt-4"
            />
          </View>

          {/* Footer Link */}
          <View className="flex-row justify-center mt-auto pt-6">
            <Text className="text-neutral-600 dark:text-neutral-400">Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-semibold">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
