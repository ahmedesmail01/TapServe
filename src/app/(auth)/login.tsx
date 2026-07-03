import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Text as RNText } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuthStore } from '../../store/useAuthStore';
import { Text } from '../../components/ui/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Mail, Lock, AlertTriangle, Eye, EyeOff } from 'lucide-react-native';

export default function Login() {
  const [email, setEmail] = useState('carlos@tapserve.com'); // default mock provider or guest email
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<'customer' | 'provider'>('customer');
  const [secureText, setSecureText] = useState(true);
  const [localError, setLocalError] = useState<string | null>(null);

  const { signIn, isLoading, error, clearError } = useAuthStore();
  const router = useRouter();

  const handleLogin = async () => {
    setLocalError(null);
    clearError();
    
    if (!email || !password) {
      setLocalError('Please fill in all fields.');
      return;
    }

    try {
      await signIn(email, password, role);
      // Store redirect is handled in index.tsx
    } catch (e: any) {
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
            {/* ===== DIAGNOSTIC TEST - REMOVE AFTER DEBUGGING ===== */}
            <View style={{ backgroundColor: 'red', padding: 20, marginBottom: 10 }}>
              <RNText style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>INLINE STYLE: If you see this red box, inline styles work</RNText>
            </View>
            <View className="bg-green-500 p-5 mb-2.5">
              <RNText className="text-white font-bold text-lg">CLASSNAME: If you see this green box, NativeWind works</RNText>
            </View>
            {/* ===== END DIAGNOSTIC TEST ===== */}
            {/* Header */}
            <View className="mb-8">
              <Text variant="h1" className="font-bold text-primary mb-2">TapServe</Text>
              <Text variant="body" className="text-neutral-500 dark:text-neutral-400">
                Sign in to book local services or manage your jobs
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
                onPress={() => {
                  setRole('customer');
                  setEmail('john@customer.com');
                }}
              >
                <Text className={`font-semibold ${role === 'customer' ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'}`}>
                  Customer
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                className={`flex-1 py-3 rounded-xl items-center ${
                  role === 'provider' ? 'bg-primary' : ''
                }`}
                onPress={() => {
                  setRole('provider');
                  setEmail('carlos@tapserve.com');
                }}
              >
                <Text className={`font-semibold ${role === 'provider' ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'}`}>
                  Provider
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input fields */}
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
              placeholder="Enter your password"
              secureTextEntry={secureText}
              autoCapitalize="none"
              leftIcon={<Lock size={20} color="#9CA3AF" />}
              rightIcon={
                <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                  {secureText ? <EyeOff size={20} color="#9CA3AF" /> : <Eye size={20} color="#9CA3AF" />}
                </TouchableOpacity>
              }
            />

            {/* Login button */}
            <Button
              label={isLoading ? 'Signing In...' : 'Sign In'}
              variant="primary"
              onPress={handleLogin}
              isLoading={isLoading}
              className="mt-4"
            />

            {/* Quick Demo Credentials Help */}
            <View className="mt-6 bg-primary/5 p-4 rounded-2xl border border-primary/10">
              <Text className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                Demo Credentials:
              </Text>
              <Text className="text-xs text-neutral-600 dark:text-neutral-400 leading-5">
                • Customer Role: Use <Text className="font-semibold">john@customer.com</Text> / password123
              </Text>
              <Text className="text-xs text-neutral-600 dark:text-neutral-400 leading-5">
                • Provider Role: Use <Text className="font-semibold">carlos@tapserve.com</Text> / password123
              </Text>
            </View>
          </View>

          {/* Footer Link */}
          <View className="flex-row justify-center mt-auto pt-6">
            <Text className="text-neutral-600 dark:text-neutral-400">Don't have an account? </Text>
            <Link href="/(auth)/signup" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
