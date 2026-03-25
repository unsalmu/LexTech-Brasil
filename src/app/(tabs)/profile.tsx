import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useUserStore } from '@/stores/user-store';
import { XPBar } from '@/components/common/XPBar';
import { StreakBadge } from '@/components/common/StreakBadge';
import { ACHIEVEMENTS } from '@/lib/gamification/achievements';
import { COLORS } from '@/constants';

export default function ProfileScreen() {
  const { user, unlockedAchievements, signOut } = useUserStore();

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          className="px-5 pt-6 pb-8 items-center"
          style={{ backgroundColor: COLORS.primary }}
        >
          <View className="w-20 h-20 rounded-full bg-white/20 items-center justify-center mb-3">
            <Text style={{ fontSize: 40 }}>👤</Text>
          </View>
          <Text className="text-white text-2xl font-bold">
            {user.display_name || 'Estudante'}
          </Text>
          <Text className="text-blue-200 text-sm mt-1">{user.email}</Text>
          <View className="mt-4">
            <StreakBadge count={user.streak_count} size="md" />
          </View>
        </View>

        {/* XP Progress */}
        <View className="mx-5 -mt-4 mb-4">
          <XPBar xp={user.xp} />
        </View>

        {/* Stats */}
        <View className="mx-5 mb-5 flex-row gap-3">
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-2xl font-bold" style={{ color: COLORS.primary }}>
              {user.xp.toLocaleString()}
            </Text>
            <Text className="text-xs text-gray-400 mt-1">Total XP</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-2xl font-bold text-orange-500">{user.streak_count}</Text>
            <Text className="text-xs text-gray-400 mt-1">Day Streak</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center">
            <Text className="text-2xl font-bold text-green-500">{unlockedAchievements.length}</Text>
            <Text className="text-xs text-gray-400 mt-1">Badges</Text>
          </View>
        </View>

        {/* Achievements */}
        <View className="mx-5 mb-5">
          <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">
            Conquistas
          </Text>
          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row flex-wrap gap-2">
              {ACHIEVEMENTS.map((achievement) => {
                const unlocked = unlockedAchievements.includes(achievement.id);
                return (
                  <View
                    key={achievement.id}
                    className="items-center p-2 rounded-xl"
                    style={{
                      backgroundColor: unlocked ? '#E8F4FD' : '#F5F5F5',
                      width: 72,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 28,
                        opacity: unlocked ? 1 : 0.25,
                      }}
                    >
                      {achievement.icon}
                    </Text>
                    <Text
                      className="text-center mt-1"
                      style={{
                        fontSize: 9,
                        color: unlocked ? COLORS.primary : '#BDBDBD',
                        fontWeight: '600',
                      }}
                      numberOfLines={2}
                    >
                      {achievement.name}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Sign out */}
        <View className="mx-5 mb-8">
          <TouchableOpacity
            onPress={signOut}
            className="bg-white rounded-2xl py-4 items-center shadow-sm border border-gray-100"
          >
            <Text className="text-red-500 font-semibold">Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
