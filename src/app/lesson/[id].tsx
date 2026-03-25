import React, { useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useLessonStore } from '@/stores/lesson-store';
import { useUserStore } from '@/stores/user-store';
import { FlashCard } from '@/components/flashcard/FlashCard';
import { calculateSessionXP } from '@/lib/gamification/xp';
import { COLORS } from '@/constants';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { currentSession, sessionLoading, startFlashcardSession, answerCard, clearSession } =
    useLessonStore();
  const { user, addXP, recordStudySession } = useUserStore();

  useEffect(() => {
    if (id && user?.id) {
      startFlashcardSession(id, user.id);
    }
    return () => clearSession();
  }, [id, user?.id]);

  const handleAnswer = async (correct: boolean) => {
    if (!user) return;
    await answerCard(correct, user.id);
  };

  const handleComplete = async () => {
    if (!currentSession || !user) return;
    const xp = calculateSessionXP(
      currentSession.correct,
      currentSession.cards.length,
      user.streak_count > 0
    );
    await addXP(xp.total);
    await recordStudySession();
    router.back();
  };

  if (sessionLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text className="text-gray-400 mt-4">Loading cards...</Text>
      </SafeAreaView>
    );
  }

  if (!currentSession) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center px-8">
        <Text style={{ fontSize: 48 }}>📚</Text>
        <Text className="text-xl font-bold text-gray-700 mt-4 text-center">
          No cards available
        </Text>
        <Text className="text-gray-400 text-center mt-2">
          All cards are up to date — check back later!
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 rounded-xl py-3 px-6"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (currentSession.completed) {
    const xp = calculateSessionXP(
      currentSession.correct,
      currentSession.cards.length,
      user?.streak_count ? user.streak_count > 0 : false
    );
    return (
      <SafeAreaView className="flex-1 bg-white px-6 items-center justify-center">
        <Text style={{ fontSize: 64 }}>🎉</Text>
        <Text className="text-3xl font-bold text-gray-800 mt-4">Sessão Completa!</Text>
        <Text className="text-gray-500 mt-2 text-center">
          You reviewed {currentSession.cards.length} cards
        </Text>

        <View className="w-full mt-8 bg-gray-50 rounded-2xl p-6 gap-4">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500">Correct</Text>
            <Text className="font-bold text-green-500 text-lg">{currentSession.correct} ✓</Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500">To Review</Text>
            <Text className="font-bold text-red-400 text-lg">{currentSession.incorrect} ✗</Text>
          </View>
          <View className="h-px bg-gray-200" />
          <View className="flex-row justify-between items-center">
            <Text className="font-bold text-gray-700">XP Earned</Text>
            <Text className="font-bold text-xl" style={{ color: COLORS.primary }}>
              +{xp.total} XP
            </Text>
          </View>
          {xp.streak_bonus > 0 && (
            <Text className="text-center text-orange-500 text-sm font-medium">
              🔥 +{xp.streak_bonus} streak bonus!
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={handleComplete}
          className="w-full mt-6 rounded-2xl py-5 items-center"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Text className="text-white font-bold text-lg">Continue →</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const card = currentSession.cards[currentSession.current_index];
  if (!card) return null;

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center px-5 py-3">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center"
        >
          <Text className="text-gray-400 text-2xl">✕</Text>
        </TouchableOpacity>
        <Text className="font-semibold text-gray-500 text-sm">
          {currentSession.correct}/{currentSession.cards.length} correct
        </Text>
        <View className="w-10" />
      </View>

      {/* Card */}
      <View className="flex-1 px-5">
        <FlashCard
          card={card}
          onCorrect={() => handleAnswer(true)}
          onIncorrect={() => handleAnswer(false)}
          cardIndex={currentSession.current_index}
          totalCards={currentSession.cards.length}
        />
      </View>
    </SafeAreaView>
  );
}
