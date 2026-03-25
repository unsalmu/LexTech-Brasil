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
import { COLORS, APP_CONFIG } from '@/constants';

type Step = 1 | 2 | 3;

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dailyGoal, setDailyGoal] = useState(10);
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    if (!name.trim() || !email.trim()) return;
    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        shouldCreateUser: true,
        data: { display_name: name.trim(), daily_goal_minutes: dailyGoal },
      },
    });

    setLoading(false);

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert(
        'Check your email!',
        `We sent a sign-in link to ${email}. Click it to start learning.`,
        [{ text: 'OK', onPress: () => router.replace('/(auth)') }]
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <View className="flex-1 px-6 pt-16 pb-8">
        {/* Progress dots */}
        <View className="flex-row gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <View
              key={s}
              className="h-2 flex-1 rounded-full"
              style={{ backgroundColor: s <= step ? COLORS.primary : '#E0E0E0' }}
            />
          ))}
        </View>

        {step === 1 && (
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
              Bem-vindo! 👋
            </Text>
            <Text className="text-gray-500 mb-8 text-base leading-6">
              Let's get you set up. What's your name?
            </Text>
            <TextInput
              className="border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg text-gray-800 mb-4"
              placeholder="Your name"
              placeholderTextColor="#BDBDBD"
              value={name}
              onChangeText={setName}
              autoFocus
            />
            <TextInput
              className="border-2 border-gray-200 rounded-2xl px-4 py-4 text-base text-gray-800"
              placeholder="Work email"
              placeholderTextColor="#BDBDBD"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <View className="flex-1" />
            <TouchableOpacity
              onPress={() => setStep(2)}
              disabled={!name.trim() || !email.trim()}
              className="rounded-2xl py-4 items-center mt-4"
              style={{ backgroundColor: name.trim() && email.trim() ? COLORS.primary : '#BDBDBD' }}
            >
              <Text className="text-white font-bold text-base">Continue →</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
              Seu objetivo diário 🎯
            </Text>
            <Text className="text-gray-500 mb-8 text-base leading-6">
              Consistency beats intensity. Pick a goal you'll actually keep.
            </Text>
            {APP_CONFIG.DAILY_GOALS.map((mins) => (
              <TouchableOpacity
                key={mins}
                onPress={() => setDailyGoal(mins)}
                className="border-2 rounded-2xl px-5 py-5 mb-3 flex-row justify-between items-center"
                style={{
                  borderColor: dailyGoal === mins ? COLORS.primary : '#E0E0E0',
                  backgroundColor: dailyGoal === mins ? '#E8F4FD' : 'white',
                }}
              >
                <View>
                  <Text
                    className="text-lg font-bold"
                    style={{ color: dailyGoal === mins ? COLORS.primary : '#2C3E50' }}
                  >
                    {mins} min/day
                  </Text>
                  <Text className="text-sm text-gray-400 mt-0.5">
                    {mins === 5 ? 'Light — 2-3 terms' : mins === 10 ? 'Standard — 5-6 terms' : 'Intensive — 8-10 terms'}
                  </Text>
                </View>
                {dailyGoal === mins && (
                  <Text className="text-2xl">✓</Text>
                )}
              </TouchableOpacity>
            ))}
            <View className="flex-1" />
            <TouchableOpacity
              onPress={() => setStep(3)}
              className="rounded-2xl py-4 items-center"
              style={{ backgroundColor: COLORS.primary }}
            >
              <Text className="text-white font-bold text-base">Continue →</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 3 && (
          <View className="flex-1 items-center justify-center">
            <Text style={{ fontSize: 80 }}>🇧🇷</Text>
            <Text className="text-3xl font-bold text-gray-800 mt-6 mb-3 text-center">
              Vamos começar!
            </Text>
            <Text className="text-gray-500 text-center text-base leading-6 mb-8">
              Your first lesson: LGPD & Data Privacy.{'\n'}
              The most critical module for your{'\n'}Brazil operations.
            </Text>
            <View className="bg-gray-50 rounded-2xl p-5 w-full mb-8">
              <Text className="text-gray-600 text-sm font-semibold mb-2">Your plan:</Text>
              <Text className="text-gray-500 text-sm">👤 {name}</Text>
              <Text className="text-gray-500 text-sm mt-1">⏱️ {dailyGoal} min/day</Text>
              <Text className="text-gray-500 text-sm mt-1">🚀 Starting with LGPD module</Text>
            </View>
            <TouchableOpacity
              onPress={handleStart}
              disabled={loading}
              className="w-full rounded-2xl py-5 items-center"
              style={{ backgroundColor: COLORS.primary }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">
                  Começar a aprender! 🎓
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
