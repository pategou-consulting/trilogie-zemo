import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { useThemeColors } from '@/hooks/UseThemeColors';

interface Props {
  label: string;
  price: string;
  icon: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  onPress?: () => void;
}

export function VehicleCard({ label, price, icon, active, onPress }: Props) {
  const colors = useThemeColors();
  return (
    <Pressable 
      onPress={onPress}
      className={`mr-3 p-5 rounded-3xl items-start border-2 ${active ? 'border-primary' : 'border-transparent'}`}
      style={{ backgroundColor: active ? colors.cardSecondary : colors.card, width: 140, height: 140 }}
    >
      <View className={`p-2 rounded-xl ${active ? 'bg-primary' : 'bg-zinc-800'}`}>
        <Ionicons name={icon} size={24} color={active ? 'black' : colors.primary} />
      </View>
      <View className="mt-auto">
        <ThemedText className={`font-bold ${active ? 'text-white' : 'opacity-70'}`}>{label}</ThemedText>
        <ThemedText className="text-primary font-black text-lg">
          {price} <ThemedText className="text-[10px] font-normal text-white/50">CFA</ThemedText>
        </ThemedText>
      </View>
    </Pressable>
  );
}