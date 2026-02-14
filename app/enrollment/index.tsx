import React from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ui/ThemedText';
import { ZemoInput } from '@/components/ui/Input';
import { ZemoButton } from '@/components/ui/Button';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';

export default function EnrollmentScreen() {
  const colors = useThemeColors();
  const router = useRouter();

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      {/* Header avec bouton retour */}
      <View className="pt-14 px-6 pb-4 flex-row items-center">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.card }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <ThemedText variant="h2" className="ml-4">Enrôlement Conducteur</ThemedText>
      </View>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInRight.delay(200)}>
          <ThemedText variant="caption" className="mb-6 opacity-70">
            Enregistrez un nouveau conducteur pour la **Zone A (Simbock)**.
          </ThemedText>

          {/* Section Informations Personnelles */}
          <View className="mb-8">
            <ThemedText className="text-primary font-bold mb-4 uppercase text-xs tracking-widest">
              Identité du conducteur
            </ThemedText>
            <ZemoInput label="Nom complet" placeholder="Nom et Prénom" icon="person-outline" />
            <ZemoInput label="Téléphone" placeholder="6xx xxx xxx" keyboardType="phone-pad" icon="call-outline" />
            <ZemoInput label="Numéro CNI" placeholder="10XXXXXXXX" icon="card-outline" />
          </View>

          {/* Section Véhicule */}
          <View className="mb-8">
            <ThemedText className="text-primary font-bold mb-4 uppercase text-xs tracking-widest">
              Détails du véhicule
            </ThemedText>
            <ZemoInput label="Matricule / Numéro Châssis" placeholder="LT-123-XY" icon="barcode-outline" />
            <ZemoInput label="Type" placeholder="Moto / Berline / Prestige" icon="car-sport-outline" />
          </View>

          {/* Section Photo (Placeholder) */}
          <TouchableOpacity 
            className="h-32 rounded-2xl border-2 border-dashed items-center justify-center mb-10"
            style={{ borderColor: colors.border, backgroundColor: colors.card }}
          >
            <Ionicons name="camera-outline" size={32} color={colors.textSecondary} />
            <ThemedText variant="caption" className="mt-2">Prendre une photo du conducteur</ThemedText>
          </TouchableOpacity>

          <ZemoButton 
            title="Valider l'Enrôlement" 
            onPress={() => alert("Conducteur enregistré avec succès !")} 
            className="mb-10"
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}