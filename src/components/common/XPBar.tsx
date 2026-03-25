import React from 'react';
import { View, Text } from 'react-native';
import { getXPProgress } from '@/lib/gamification/xp';

interface XPBarProps {
  xp: number;
  compact?: boolean;
}

export function XPBar({ xp, compact = false }: XPBarProps) {
  const progress = getXPProgress(xp);

  if (compact) {
    return (
      <View className="flex-row items-center gap-2">
        <View className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full bg-primary-500 rounded-full"
            style={{ width: `${progress.progress_percent}%` }}
          />
        </View>
        <Text className="text-xs text-gray-500 font-medium">
          {xp.toLocaleString()} XP
        </Text>
      </View>
    );
  }

  return (
    <View className="bg-white rounded-xl p-4 shadow-sm">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-sm font-bold text-primary-500">
          Lv.{progress.current_level.level} — {progress.current_level.title_pt}
        </Text>
        <Text className="text-xs text-gray-500">
          {xp.toLocaleString()} XP
        </Text>
      </View>
      <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{
            width: `${progress.progress_percent}%`,
            backgroundColor: '#1B4F72',
          }}
        />
      </View>
      {progress.next_level && (
        <Text className="text-xs text-gray-400 mt-1 text-right">
          {progress.xp_needed_for_next} XP to {progress.next_level.title_pt}
        </Text>
      )}
    </View>
  );
}
