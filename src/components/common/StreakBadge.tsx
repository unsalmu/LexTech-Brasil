import React from 'react';
import { View, Text } from 'react-native';

interface StreakBadgeProps {
  count: number;
  size?: 'sm' | 'md' | 'lg';
}

export function StreakBadge({ count, size = 'md' }: StreakBadgeProps) {
  const sizeStyles = {
    sm: { container: 'px-2 py-1', text: 'text-sm', emoji: '14px' },
    md: { container: 'px-3 py-2', text: 'text-base', emoji: '18px' },
    lg: { container: 'px-4 py-3', text: 'text-xl', emoji: '24px' },
  };

  const styles = sizeStyles[size];

  return (
    <View
      className={`flex-row items-center gap-1 rounded-full ${styles.container}`}
      style={{ backgroundColor: count > 0 ? '#FF6B35' : '#E0E0E0' }}
    >
      <Text style={{ fontSize: parseInt(styles.emoji) }}>🔥</Text>
      <Text
        className={`font-bold ${styles.text}`}
        style={{ color: count > 0 ? 'white' : '#9E9E9E' }}
      >
        {count}
      </Text>
    </View>
  );
}
