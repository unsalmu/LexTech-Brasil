import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/lib/api/supabase';
import { useUserStore } from '@/stores/user-store';
import type { ConversationContent, ConversationTurn, ConversationChoice } from '@/types';
import { COLORS } from '@/constants';

type ChoiceOutcome = 'correct' | 'wrong' | 'partial' | null;

export default function ConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user, addXP, recordStudySession } = useUserStore();
  const [scenario, setScenario] = useState<ConversationContent | null>(null);
  const [turnIndex, setTurnIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<ChoiceOutcome>(null);
  const [totalXP, setTotalXP] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadScenario = async () => {
      const { data } = await supabase
        .from('lessons')
        .select('content_json')
        .eq('id', id)
        .single();
      if (data) {
        setScenario(data.content_json as ConversationContent);
      }
      setLoading(false);
    };
    if (id) loadScenario();
  }, [id]);

  const handleChoiceSelect = (choiceIndex: number) => {
    if (selectedChoice !== null) return;
    const turn = scenario!.turns[turnIndex];
    const choice = turn.choices[choiceIndex];
    setSelectedChoice(choiceIndex);
    setOutcome(choice.outcome);
    setTotalXP((prev) => prev + choice.xp);
  };

  const handleNext = () => {
    if (!scenario) return;
    const nextTurn = turnIndex + 1;
    if (nextTurn >= scenario.turns.length) {
      setCompleted(true);
    } else {
      setTurnIndex(nextTurn);
      setSelectedChoice(null);
      setOutcome(null);
    }
  };

  const handleFinish = async () => {
    await addXP(totalXP);
    await recordStudySession();
    router.back();
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!scenario) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center px-8">
        <Text className="text-xl font-bold text-gray-700">Scenario not found</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text style={{ color: COLORS.primary }}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (completed) {
    return (
      <SafeAreaView className="flex-1 bg-white px-6 items-center justify-center">
        <Text style={{ fontSize: 64 }}>🎉</Text>
        <Text className="text-3xl font-bold text-gray-800 mt-4 text-center">
          Cenário Concluído!
        </Text>
        <View className="bg-gray-50 rounded-2xl p-6 w-full mt-6">
          <View className="flex-row justify-between">
            <Text className="text-gray-500">XP Earned</Text>
            <Text className="font-bold text-xl" style={{ color: COLORS.primary }}>
              +{totalXP} XP
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={handleFinish}
          className="w-full mt-6 rounded-2xl py-5 items-center"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Text className="text-white font-bold text-lg">Continue →</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const currentTurn: ConversationTurn = scenario.turns[turnIndex];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View
        className="px-5 py-4 flex-row items-center gap-3"
        style={{ backgroundColor: COLORS.primary }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-white text-lg">✕</Text>
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-white font-bold">{scenario.title}</Text>
          <Text className="text-blue-200 text-xs">
            Turn {turnIndex + 1} of {scenario.turns.length}
          </Text>
        </View>
        <Text className="text-yellow-300 font-bold">+{totalXP} XP</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        {/* Speech bubble */}
        <View className="bg-white rounded-2xl p-5 shadow-sm mb-6">
          <Text className="text-xs font-semibold text-gray-400 uppercase mb-2">
            {currentTurn.speaker === 'client' ? '👤 Client' : '💬 Narrator'}
          </Text>
          <Text className="text-gray-800 text-base leading-6">{currentTurn.text}</Text>
        </View>

        {/* Choices */}
        <Text className="text-sm font-bold text-gray-500 mb-3">Your response:</Text>
        {currentTurn.choices.map((choice: ConversationChoice, index: number) => {
          const isSelected = selectedChoice === index;
          const showResult = selectedChoice !== null;

          let bgColor = 'white';
          let borderColor = '#E0E0E0';
          let textColor = '#2C3E50';

          if (showResult && isSelected) {
            if (choice.outcome === 'correct') {
              bgColor = '#E8F8EF';
              borderColor = COLORS.success;
              textColor = '#1E8449';
            } else if (choice.outcome === 'wrong') {
              bgColor = '#FDEDEC';
              borderColor = COLORS.danger;
              textColor = '#C0392B';
            } else {
              bgColor = '#FEF9E7';
              borderColor = COLORS.warning;
              textColor = '#9A7D0A';
            }
          }

          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleChoiceSelect(index)}
              disabled={selectedChoice !== null}
              className="rounded-xl p-4 mb-3 border-2"
              style={{ backgroundColor: bgColor, borderColor }}
            >
              <Text className="text-base" style={{ color: textColor }}>
                {choice.text}
              </Text>
              {showResult && isSelected && choice.feedback && (
                <Text className="text-sm mt-2 italic" style={{ color: textColor, opacity: 0.8 }}>
                  {choice.feedback}
                </Text>
              )}
              {showResult && isSelected && (
                <Text className="text-xs font-bold mt-1" style={{ color: textColor }}>
                  {choice.outcome === 'correct' ? `✓ Correct! +${choice.xp} XP` :
                   choice.outcome === 'partial' ? `≈ Partial +${choice.xp} XP` : '✗ Not quite'}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Next button */}
        {selectedChoice !== null && (
          <TouchableOpacity
            onPress={handleNext}
            className="rounded-2xl py-4 items-center mt-2"
            style={{ backgroundColor: COLORS.primary }}
          >
            <Text className="text-white font-bold text-base">
              {turnIndex + 1 < scenario.turns.length ? 'Next Turn →' : 'Complete Scenario →'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
