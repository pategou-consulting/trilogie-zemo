import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/ui/ThemedText';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, SlideInDown } from 'react-native-reanimated';

export default function RideTrackingScreen() {
  const { id } = useLocalSearchParams();
  const colors = useThemeColors();
  const router = useRouter();

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      {/* Zone Carte (Plus grande ici pour le tracking) */}
      <View className="flex-1 bg-zinc-800 justify-center items-center">
        <ThemedText className="opacity-20 text-xs">Vue Carte Temps Réel (Polyline)</ThemedText>
        {/* Placeholder pour le marqueur du chauffeur */}
        <View className="p-3 bg-primary rounded-full shadow-xl shadow-primary/50">
          <Ionicons name="bicycle" size={24} color="black" />
        </View>
      </View>

      {/* Panneau d'informations Chauffeur (Inspiré de 4.jpg) */}
      <Animated.View 
        entering={SlideInDown.springify().damping(15)}
        className="absolute bottom-0 left-0 right-0 rounded-t-[40px] px-6 pt-8 pb-10"
        style={{ backgroundColor: colors.card, borderTopWidth: 1, borderColor: colors.border }}
      >
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
             <View className="w-16 h-16 rounded-full bg-zinc-700 overflow-hidden border-2 border-primary">
                {/* Image du chauffeur - Maquette 4.jpg */}
                <Image 
                  source={{ uri: 'https://avatar.iran.liara.run/public/job/driver/male' }} 
                  className="w-full h-full"
                />
             </View>
             <View className="ml-4">
                <ThemedText variant="h2">Oumarou S.</ThemedText>
                <View className="flex-row items-center">
                   <Ionicons name="star" size={14} color={colors.primary} />
                   <ThemedText variant="caption" className="ml-1">4.9 • Zemo Moto</ThemedText>
                </View>
             </View>
          </View>
          
          <TouchableOpacity className="w-12 h-12 bg-zemo-card border border-zemo-border rounded-full items-center justify-center">
            <Ionicons name="chatbubble-ellipses" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Détails du trajet */}
        <View className="bg-zemo-card p-4 rounded-2xl mb-6 border border-zemo-border">
           <View className="flex-row items-center mb-3">
              <View className="w-2 h-2 rounded-full bg-primary mr-3" />
              <ThemedText className="text-sm">Arrivée prévue dans : <ThemedText className="text-primary font-bold">4 min</ThemedText></ThemedText>
           </View>
           <ThemedText variant="caption" className="ml-5">Destination : Carrefour Bastos (Immeuble Rose)</ThemedText>
        </View>

        {/* Boutons d'action */}
        <View className="flex-row space-x-3 gap-3">
           <TouchableOpacity 
             className="flex-1 h-14 bg-red-500/10 border border-red-500/20 rounded-2xl items-center justify-center flex-row"
             onPress={() => alert("Alerte SOS envoyée !")}
           >
             <Ionicons name="warning" size={20} color="#EF4444" />
             <ThemedText className="text-red-500 font-bold ml-2">SOS</ThemedText>
           </TouchableOpacity>

           <TouchableOpacity 
             onPress={() => router.back()}
             className="flex-1 h-14 bg-zinc-800 rounded-2xl items-center justify-center"
           >
             <ThemedText className="font-bold">Annuler</ThemedText>
           </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}