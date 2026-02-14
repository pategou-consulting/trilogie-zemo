import React from 'react';
import { View, ScrollView, ActivityIndicator, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui/ThemedText';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { useAuthApi } from '@/hooks/useAuthApi';
import { useAuthStore } from '@/hooks/useAuth';

export default function ProfileScreen() {
  const colors = useThemeColors();
  const { getProfile } = useAuthApi();
  const logout = useAuthStore((state) => state.logout); // Assure-toi d'avoir logout dans ton store

  const { data: user, isLoading, error, refetch } = getProfile;

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center" style={{ backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1" style={{ backgroundColor: colors.background }}>
      {/* Header Profil */}
      <View className="items-center pt-16 pb-8 px-6">
        <View className="w-24 h-24 rounded-full bg-zinc-800 items-center justify-center border-4 border-primary/20">
          <Ionicons name="person" size={50} color={colors.primary} />
        </View>
        <ThemedText className="text-2xl font-black mt-4">{user?.username}</ThemedText>
        <View className="bg-primary px-3 py-1 rounded-full mt-2">
          <ThemedText className="text-black font-bold text-xs">{user?.role}</ThemedText>
        </View>
      </View>

      <View className="px-6 space-y-4">
        {/* Infos Personnelles */}
        <ProfileItem icon="mail" label="Email" value={user?.email} />
        <ProfileItem icon="call" label="Téléphone" value={user?.phone || "Non renseigné"} />
        
        {/* Zone de l'utilisateur */}
        {user?.zone && (
          <View className="mt-6">
             <ThemedText className="opacity-40 font-bold text-xs uppercase mb-3">Ma Zone</ThemedText>
             <ProfileItem icon="location" label="Quartier" value={user.zone.name} />
          </View>
        )}

        {/* Détails Véhicule (Si c'est un DRIVER) */}
        {user?.vehicle && (
          <View className="mt-6 p-5 rounded-3xl bg-zinc-900 border border-white/5">
            <ThemedText className="text-primary font-black mb-4">MON VÉHICULE</ThemedText>
            <View className="flex-row justify-between items-center">
              <View>
                <ThemedText className="font-bold text-lg">{user.vehicle.brand_model}</ThemedText>
                <ThemedText className="opacity-50">{user.vehicle.immat_plate}</ThemedText>
              </View>
              <View className="p-3 bg-primary/10 rounded-2xl">
                <Ionicons name={user.vehicle.vehicle_type === 'MOTO' ? 'bicycle' : 'car'} size={30} color={colors.primary} />
              </View>
            </View>
          </View>
        )}

        {/* Actions */}
        <Pressable 
          onPress={() => logout()}
          className="mt-10 flex-row items-center justify-center p-5 rounded-2xl bg-red-500/10 border border-red-500/20"
        >
          <Ionicons name="log-out" size={20} color="#ef4444" style={{ marginRight: 10 }} />
          <ThemedText className="text-red-500 font-bold">Se déconnecter</ThemedText>
        </Pressable>
      </View>

      <View className="h-20" />
    </ScrollView>
  );
}

// Petit composant interne pour les lignes d'info
function ProfileItem({ icon, label, value }: { icon: any, label: string, value: string }) {
  const colors = useThemeColors();
  return (
    <View className="flex-row items-center p-4 rounded-2xl bg-zinc-900/50 mb-3">
      <View className="w-10 h-10 rounded-xl bg-zinc-800 items-center justify-center mr-4">
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <View>
        <ThemedText className="opacity-40 text-xs">{label}</ThemedText>
        <ThemedText className="font-bold">{value}</ThemedText>
      </View>
    </View>
  );
}