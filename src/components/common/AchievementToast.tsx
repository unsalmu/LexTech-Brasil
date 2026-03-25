import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import type { Achievement } from '@/types';

interface AchievementToastProps {
  achievement: Achievement;
  onDismiss: () => void;
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
      Animated.delay(2500),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: -50, duration: 300, useNativeDriver: true }),
      ]),
    ]).start(() => onDismiss());
  }, []);

  return (
    <Animated.View
      style={{ opacity, transform: [{ translateY }] }}
      className="absolute top-12 left-4 right-4 z-50"
    >
      <View className="bg-white rounded-2xl p-4 shadow-lg border border-yellow-200 flex-row items-center gap-3">
        <Text style={{ fontSize: 32 }}>{achievement.icon}</Text>
        <View className="flex-1">
          <Text className="text-xs font-semibold text-yellow-600 uppercase tracking-wide">
            Achievement Unlocked!
          </Text>
          <Text className="text-base font-bold text-gray-800">{achievement.name}</Text>
          <Text className="text-sm text-gray-500">{achievement.description}</Text>
        </View>
      </View>
    </Animated.View>
  );
}
