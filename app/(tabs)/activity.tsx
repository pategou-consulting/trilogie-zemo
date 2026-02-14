import React from 'react';
import { View, ScrollView, Pressable, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui/ThemedText';
import { useThemeColors } from '@/hooks/UseThemeColors';

// Données fictives (Mock Data)
const MOCK_ACTIVITIES = [
  {
    id: '1',
    date: 'Aujourd\'hui, 14:20',
    pickup: 'Carrefour Ndokotti',
    dropoff: 'Bonanjo',
    price: '1 200',
    status: 'Terminée',
    vehicle: 'Zemo Taxi',
    icon: 'car-sport'
  },
  {
    id: '2',
    date: 'Hier, 09:15',
    pickup: 'Akwa Palace',
    dropoff: 'Marché des fleurs',
    price: '500',
    status: 'Terminée',
    vehicle: 'Zemo Moto',
    icon: 'bicycle'
  },
  {
    id: '3',
    date: '12 Fév, 18:45',
    pickup: 'Yassa',
    dropoff: 'Logbessou',
    price: '2 500',
    status: 'Annulée',
    vehicle: 'Confort',
    icon: 'shield-checkmark'
  },
];

export default function Activiter() {
  const colors = useThemeColors();

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      {/* Header */}
      <View className="pt-16 pb-6 px-6 border-b border-white/5">
        <ThemedText className="text-3xl font-black">Activités</ThemedText>
        <ThemedText className="opacity-50 mt-1">Retrouvez vos trajets récents</ThemedText>
      </View>

      {/* Liste des activités */}
      <FlatList
        data={MOCK_ACTIVITIES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center justify-center mt-20">
            <Ionicons name="receipt-outline" size={60} color={colors.primary} style={{ opacity: 0.2 }} />
            <ThemedText className="opacity-40 mt-4">Aucune activité pour le moment</ThemedText>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable 
              className="mb-4 p-5 rounded-3xl bg-zinc-900/50 border border-white/5 flex-row items-center"
              android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
            >

            <View className="w-14 h-14 rounded-2xl bg-zinc-800 items-center justify-center mr-4">
              <Ionicons name={item.icon as any} size={28} color={item.status === 'Annulée' ? '#666' : colors.primary} />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-start">
                <ThemedText className="font-bold text-lg">{item.vehicle}</ThemedText>
                <ThemedText className={`font-black ${item.status === 'Annulée' ? 'line-through opacity-30' : 'text-primary'}`}>
                  {item.price} <ThemedText className="text-[10px]">CFA</ThemedText>
                </ThemedText>
              </View>
              
              <View className="mt-2 flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
                <ThemedText numberOfLines={1} className="text-xs opacity-60 flex-1">{item.pickup}</ThemedText>
              </View>
              
              <View className="mt-1 flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-primary mr-2" />
                <ThemedText numberOfLines={1} className="text-xs opacity-60 flex-1">{item.dropoff}</ThemedText>
              </View>

              <View className="mt-3 flex-row justify-between items-center">
                <ThemedText className="text-[10px] opacity-30">{item.date}</ThemedText>
                <View className={`px-2 py-0.5 rounded-md ${item.status === 'Annulée' ? 'bg-red-500/10' : 'bg-green-500/10'}`}>
                   <ThemedText className={`text-[10px] font-bold ${item.status === 'Annulée' ? 'text-red-500' : 'text-green-500'}`}>
                    {item.status.toUpperCase()}
                   </ThemedText>
                </View>
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}