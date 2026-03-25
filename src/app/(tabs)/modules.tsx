import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLessonStore } from '@/stores/lesson-store';
import { useUserStore } from '@/stores/user-store';
import { ModuleCard } from '@/components/common/ModuleCard';

export default function ModulesScreen() {
  const router = useRouter();
  const { modules, fetchModules } = useLessonStore();
  const { user } = useUserStore();

  useEffect(() => {
    fetchModules();
  }, []);

  const userLevel = user?.level ?? 1;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-5 pt-4 pb-2">
        <Text className="text-2xl font-bold text-gray-800">Módulos de Aprendizado</Text>
        <Text className="text-gray-500 text-sm mt-1">
          Master Brazilian legal Portuguese step by step
        </Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-2" showsVerticalScrollIndicator={false}>
        {modules.map((mod) => (
          <ModuleCard
            key={mod.id}
            module={mod}
            userLevel={userLevel}
            progress={0}
            onPress={() => router.push(`/lesson/${mod.id}`)}
          />
        ))}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
