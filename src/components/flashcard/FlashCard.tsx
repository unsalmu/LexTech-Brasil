import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import type { VocabItem } from '@/types';
import { COLORS } from '@/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface FlashCardProps {
  card: VocabItem;
  onCorrect: () => void;
  onIncorrect: () => void;
  cardIndex: number;
  totalCards: number;
}

export function FlashCard({ card, onCorrect, onIncorrect, cardIndex, totalCards }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const position = useRef(new Animated.ValueXY()).current;
  const swipeOpacity = useRef(new Animated.Value(0)).current;
  const swipeLabel = useRef<'correct' | 'incorrect' | null>(null);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) =>
      Math.abs(gesture.dx) > 10 && isFlipped,
    onPanResponderMove: (_, gesture) => {
      position.setValue({ x: gesture.dx, y: gesture.dy * 0.3 });
      const isRight = gesture.dx > 0;
      swipeLabel.current = isRight ? 'correct' : 'incorrect';
      swipeOpacity.setValue(Math.min(1, Math.abs(gesture.dx) / SWIPE_THRESHOLD));
    },
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dx > SWIPE_THRESHOLD) {
        swipeOut('right');
      } else if (gesture.dx < -SWIPE_THRESHOLD) {
        swipeOut('left');
      } else {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
        }).start();
        swipeOpacity.setValue(0);
      }
    },
  });

  const swipeOut = (direction: 'right' | 'left') => {
    const x = direction === 'right' ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      if (direction === 'right') {
        onCorrect();
      } else {
        onIncorrect();
      }
      // Reset
      position.setValue({ x: 0, y: 0 });
      swipeOpacity.setValue(0);
      setIsFlipped(false);
      flipAnim.setValue(0);
    });
  };

  const handleFlip = () => {
    if (isFlipped) return;
    Animated.spring(flipAnim, {
      toValue: 180,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start(() => setIsFlipped(true));
  };

  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });

  const correctOpacity = swipeOpacity.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <View className="items-center justify-center" style={{ height: 420 }}>
      {/* Progress */}
      <View className="w-full mb-4">
        <View className="flex-row justify-between mb-1">
          <Text className="text-sm text-gray-500">{cardIndex + 1} of {totalCards}</Text>
          <Text className="text-sm text-gray-400">{Math.round(((cardIndex) / totalCards) * 100)}%</Text>
        </View>
        <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full rounded-full"
            style={{
              width: `${((cardIndex) / totalCards) * 100}%`,
              backgroundColor: COLORS.primary,
            }}
          />
        </View>
      </View>

      {/* Card */}
      <Animated.View
        style={{
          transform: [
            { translateX: position.x },
            { translateY: position.y },
            { rotate },
          ],
          width: '100%',
        }}
        {...panResponder.panHandlers}
      >
        {/* Correct indicator */}
        <Animated.View
          style={{ opacity: correctOpacity }}
          className="absolute top-6 left-6 z-10 border-4 border-green-500 rounded-lg px-3 py-1"
        >
          <Text className="text-green-500 font-bold text-xl">SEI ✓</Text>
        </Animated.View>

        {/* Incorrect indicator */}
        <Animated.View
          style={{ opacity: correctOpacity }}
          className="absolute top-6 right-6 z-10 border-4 border-red-500 rounded-lg px-3 py-1"
        >
          <Text className="text-red-500 font-bold text-xl">✗ NÃO</Text>
        </Animated.View>

        {/* Front face */}
        <Animated.View
          style={{
            backfaceVisibility: 'hidden',
            transform: [{ rotateY: frontInterpolate }],
            position: isFlipped ? 'absolute' : 'relative',
          }}
        >
          <TouchableOpacity
            onPress={handleFlip}
            className="bg-white rounded-3xl p-8 shadow-lg items-center justify-center"
            style={{ minHeight: 300 }}
            activeOpacity={0.95}
          >
            <Text className="text-xs text-gray-400 uppercase tracking-widest mb-4">
              {card.category.replace('_', ' ')}
            </Text>
            <Text
              className="text-3xl font-bold text-center mb-6"
              style={{ color: COLORS.primary }}
            >
              {card.term_pt}
            </Text>
            <View className="bg-gray-100 rounded-xl px-4 py-2">
              <Text className="text-gray-500 text-sm">Tap to reveal →</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Back face */}
        <Animated.View
          style={{
            backfaceVisibility: 'hidden',
            transform: [{ rotateY: backInterpolate }],
          }}
        >
          <View
            className="rounded-3xl p-8 shadow-lg"
            style={{ minHeight: 300, backgroundColor: COLORS.primary }}
          >
            <Text className="text-xs text-blue-200 uppercase tracking-widest mb-3">
              {card.category.replace('_', ' ')}
            </Text>
            <Text className="text-3xl font-bold text-white mb-4 text-center">
              {card.translation_en}
            </Text>
            <View className="bg-white/10 rounded-xl p-4 mb-4">
              <Text className="text-blue-100 text-sm font-semibold mb-1">Exemplo:</Text>
              <Text className="text-white text-sm italic leading-5">{card.example_pt}</Text>
              <Text className="text-blue-200 text-xs mt-2">{card.example_en}</Text>
            </View>
            <Text className="text-center text-blue-200 text-xs mt-2">
              ← Swipe to answer →
            </Text>
          </View>
        </Animated.View>
      </Animated.View>

      {/* Action buttons (shown after flip) */}
      {isFlipped && (
        <View className="flex-row gap-4 mt-6 w-full">
          <TouchableOpacity
            onPress={() => swipeOut('left')}
            className="flex-1 bg-red-100 border-2 border-red-300 rounded-2xl py-4 items-center"
          >
            <Text className="text-red-500 font-bold text-base">✗ Não sei</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => swipeOut('right')}
            className="flex-1 bg-green-100 border-2 border-green-300 rounded-2xl py-4 items-center"
          >
            <Text className="text-green-600 font-bold text-base">✓ Sei</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
