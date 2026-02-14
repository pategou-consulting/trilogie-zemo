import React from 'react';
import { Pressable,  View } from 'react-native';
import { ThemedText } from './ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/UseThemeColors';

export function PlaceSuggestions({ data, onSelect }: { data: any[], onSelect: (place: any) => void }) {
  const colors = useThemeColors();
  
  if (!data || data.length === 0) return null;

  return (
    <View style={{ backgroundColor: colors.cardSecondary }} className="rounded-2xl mt-2 overflow-hidden border border-white/5">
      {data.map((item) => (
        <Pressable 
          key={item.place_id}
          onPress={() => onSelect(item)}
          className="flex-row items-center p-4 border-b border-white/5 active:opacity-50"
        >
          <Ionicons name="location-outline" size={20} color={colors.primary} />
          <View className="ml-3 flex-1">
            <ThemedText className="font-bold">{item.structured_formatting.main_text}</ThemedText>
            <ThemedText className="text-xs opacity-50" numberOfLines={1}>{item.structured_formatting.secondary_text}</ThemedText>
          </View>
        </Pressable>
      ))}
    </View>
  );
}