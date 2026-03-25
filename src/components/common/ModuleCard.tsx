import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { Module } from '@/types';
import { LEVELS } from '@/constants';

interface ModuleCardProps {
  module: Module;
  userLevel: number;
  progress?: number; // 0-100
  onPress: () => void;
}

export function ModuleCard({ module, userLevel, progress = 0, onPress }: ModuleCardProps) {
  const isLocked = module.is_locked && userLevel < module.unlock_level;
  const levelDef = LEVELS.find((l) => l.level === module.unlock_level);

  return (
    <TouchableOpacity
      onPress={isLocked ? undefined : onPress}
      activeOpacity={isLocked ? 1 : 0.75}
      className="rounded-2xl mb-3 overflow-hidden"
      style={{
        backgroundColor: isLocked ? '#F5F5F5' : module.color,
        opacity: isLocked ? 0.7 : 1,
      }}
    >
      <View className="p-4">
        <View className="flex-row justify-between items-start">
          <View className="flex-1">
            <Text style={{ fontSize: 28 }}>{module.icon}</Text>
            <Text
              className="text-lg font-bold mt-2"
              style={{ color: isLocked ? '#9E9E9E' : 'white' }}
            >
              {module.title_pt}
            </Text>
            <Text
              className="text-sm mt-1"
              style={{ color: isLocked ? '#BDBDBD' : 'rgba(255,255,255,0.8)' }}
            >
              {module.title_en}
            </Text>
          </View>
          {isLocked && (
            <View className="bg-gray-300 rounded-full px-3 py-1 items-center">
              <Text className="text-xs text-gray-600 font-semibold">🔒</Text>
              <Text className="text-xs text-gray-500 mt-0.5">
                Lv.{module.unlock_level}
              </Text>
            </View>
          )}
          {!isLocked && progress === 100 && (
            <View className="bg-white/20 rounded-full px-3 py-1">
              <Text className="text-white text-xs font-bold">✓ Done</Text>
            </View>
          )}
        </View>

        {!isLocked && (
          <View className="mt-3">
            <View className="h-2 bg-white/20 rounded-full overflow-hidden">
              <View
                className="h-full bg-white/70 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>
            {progress > 0 && (
              <Text className="text-xs text-white/60 mt-1">{progress}% complete</Text>
            )}
          </View>
        )}

        {isLocked && levelDef && (
          <Text className="text-xs text-gray-400 mt-2">
            Unlock at Level {module.unlock_level} ({levelDef.title_pt})
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}
