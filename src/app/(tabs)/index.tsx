import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useUserStore } from '@/stores/user-store';
import { useLessonStore } from '@/stores/lesson-store';
import { StreakBadge } from '@/components/common/StreakBadge';
import { XPBar } from '@/components/common/XPBar';
import { AchievementToast } from '@/components/common/AchievementToast';
import { computeStreakStatus } from '@/lib/gamification/streak';
import { COLORS } from '@/constants';

function getGreeting(name: string): string {
  const hour = new Date().getHours();
  if (hour < 12) return `Bom dia, ${name}! ☀️`;
  if (hour < 18) return `Boa tarde, ${name}! 🌤️`;
  return `Boa noite, ${name}! 🌙`;
}

export default function HomeScreen() {
  const router = useRouter();
  const { user, newlyUnlockedAchievements, clearNewlyUnlocked } = useUserStore();
  const { modules, fetchModules } = useLessonStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    fetchModules();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchModules();
    setRefreshing(false);
  };

  if (!user) {
    router.replace('/(auth)');
    return null;
  }

  const streakStatus = computeStreakStatus(user.streak_count, user.streak_last_date);
  const firstModule = modules[0];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Achievement Toast */}
      {newlyUnlockedAchievements[0] && (
        <AchievementToast
          achievement={newlyUnlockedAchievements[0]}
          onDismiss={clearNewlyUnlocked}
        />
      )}

      <ScrollView
        className="flex-1"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-2xl font-bold text-gray-800">
            {getGreeting(user.display_name || 'Estudante')}
          </Text>
        </View>

        {/* Streak + XP card */}
        <View className="mx-5 mb-4">
          <View className="bg-white rounded-2xl p-5 shadow-sm">
            <View className="flex-row items-center justify-between mb-4">
              <StreakBadge count={user.streak_count} size="lg" />
              <View className="items-end">
                <Text className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                  Total XP
                </Text>
                <Text className="text-2xl font-bold" style={{ color: COLORS.primary }}>
                  {user.xp.toLocaleString()}
                </Text>
              </View>
            </View>
            <XPBar xp={user.xp} compact />
          </View>
        </View>

        {/* Main CTA */}
        <View className="mx-5 mb-4">
          <TouchableOpacity
            onPress={() => firstModule && router.push(`/lesson/${firstModule.id}`)}
            className="rounded-2xl py-5 px-6 items-center"
            style={{ backgroundColor: COLORS.primary }}
            activeOpacity={0.85}
          >
            <Text className="text-white font-bold text-lg">
              {streakStatus.is_active_today ? '▶ Continuar Aprendendo' : '▶ Começar Hoje'}
            </Text>
            <Text className="text-blue-200 text-sm mt-1">
              {firstModule ? firstModule.title_pt : 'LGPD & Privacidade'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Streak freeze alert */}
        {streakStatus.needs_freeze_prompt && (
          <View className="mx-5 mb-4 bg-orange-50 border border-orange-200 rounded-2xl p-4 flex-row items-center gap-3">
            <Text style={{ fontSize: 24 }}>⚠️</Text>
            <View className="flex-1">
              <Text className="text-orange-700 font-bold text-sm">Streak at risk!</Text>
              <Text className="text-orange-600 text-xs mt-0.5">
                Study before midnight to keep your {user.streak_count}-day streak
              </Text>
            </View>
          </View>
        )}

        {/* Quick stats */}
        <View className="mx-5 mb-4 flex-row gap-3">
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-3xl font-bold" style={{ color: COLORS.primary }}>
              {user.streak_count}
            </Text>
            <Text className="text-xs text-gray-400 mt-1 text-center">Day Streak</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-3xl font-bold" style={{ color: COLORS.success }}>
              {user.level}
            </Text>
            <Text className="text-xs text-gray-400 mt-1 text-center">Level</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-3xl font-bold" style={{ color: COLORS.warning }}>
              {modules.length}
            </Text>
            <Text className="text-xs text-gray-400 mt-1 text-center">Modules</Text>
          </View>
        </View>

        {/* Module preview */}
        <View className="mx-5 mb-8">
          <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">
            Your Modules
          </Text>
          {modules.slice(0, 3).map((mod) => {
            const isLocked = mod.is_locked && user.level < mod.unlock_level;
            return (
              <TouchableOpacity
                key={mod.id}
                onPress={() => !isLocked && router.push(`/lesson/${mod.id}`)}
                className="bg-white rounded-xl p-4 mb-2 flex-row items-center gap-3 shadow-sm"
                activeOpacity={isLocked ? 1 : 0.75}
              >
                <Text style={{ fontSize: 24, opacity: isLocked ? 0.4 : 1 }}>{mod.icon}</Text>
                <View className="flex-1">
                  <Text
                    className="font-semibold text-base"
                    style={{ color: isLocked ? '#BDBDBD' : '#2C3E50' }}
                  >
                    {mod.title_pt}
                  </Text>
                  <Text className="text-xs text-gray-400">
                    {isLocked ? `Unlocks at Level ${mod.unlock_level}` : mod.title_en}
                  </Text>
                </View>
                {isLocked ? (
                  <Text className="text-gray-300">🔒</Text>
                ) : (
                  <Text className="text-gray-300">›</Text>
                )}
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity onPress={() => router.push('/modules')} className="mt-2 items-center">
            <Text className="text-sm font-semibold" style={{ color: COLORS.primary }}>
              See all modules →
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
