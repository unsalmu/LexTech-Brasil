import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/api/supabase';
import { COLORS } from '@/constants';

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleMagicLink = async () => {
    if (!email.trim()) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: true },
    });
    setLoading(false);
    if (error) {
      Alert.alert('Error', error.message);
    } else {
      setSent(true);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
      style={{ backgroundColor: COLORS.primary }}
    >
      <View className="flex-1 justify-center px-6">
        {/* Logo area */}
        <View className="items-center mb-12">
          <Text style={{ fontSize: 64 }}>⚖️</Text>
          <Text className="text-white text-4xl font-bold mt-4">LexTech</Text>
          <Text className="text-blue-200 text-xl font-light">Brasil</Text>
          <Text className="text-blue-200 text-sm mt-3 text-center opacity-80">
            Brazilian Legal Portuguese{'\n'}for Legal Engineers
          </Text>
        </View>

        {/* Sign in card */}
        <View className="bg-white rounded-3xl p-6">
          {!sent ? (
            <>
              <Text className="text-2xl font-bold text-gray-800 mb-2">Welcome back</Text>
              <Text className="text-gray-500 mb-6">Enter your work email to sign in</Text>

              <TextInput
                className="border border-gray-200 rounded-xl px-4 py-4 text-base text-gray-800 bg-gray-50 mb-4"
                placeholder="your@company.com"
                placeholderTextColor="#BDBDBD"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={handleMagicLink}
              />

              <TouchableOpacity
                onPress={handleMagicLink}
                disabled={loading || !email.trim()}
                className="rounded-xl py-4 items-center"
                style={{
                  backgroundColor: email.trim() ? COLORS.primary : '#BDBDBD',
                }}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold text-base">
                    Send Sign-in Link →
                  </Text>
                )}
              </TouchableOpacity>

              <Text className="text-center text-gray-400 text-xs mt-4">
                We'll send a magic link — no password needed
              </Text>
            </>
          ) : (
            <View className="items-center py-4">
              <Text style={{ fontSize: 48 }}>📧</Text>
              <Text className="text-xl font-bold text-gray-800 mt-4 mb-2">Check your email</Text>
              <Text className="text-gray-500 text-center text-sm leading-5">
                We sent a sign-in link to{'\n'}
                <Text className="font-semibold text-gray-700">{email}</Text>
              </Text>
              <TouchableOpacity
                onPress={() => setSent(false)}
                className="mt-6"
              >
                <Text className="text-blue-500 text-sm">Use a different email</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* New user prompt */}
        <TouchableOpacity
          onPress={() => router.push('/onboarding')}
          className="mt-4 items-center"
        >
          <Text className="text-blue-200 text-sm">
            New here? <Text className="font-bold text-white">Get started →</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
