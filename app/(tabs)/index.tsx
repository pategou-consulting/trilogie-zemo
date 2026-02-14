import React, { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Location from 'expo-location'; // Ajoute cet import
import { useThemeColors } from '@/hooks/UseThemeColors';
import { BookingSheet } from '@/components/BookingSheet';
import { Map } from '@/components/Map';
import { useLocationStore } from '@/hooks/useDestination'; // Import du store

export default function RideScreen() {
  const colors = useThemeColors();
  const setPickup = useLocationStore((state) => state.setPickup);

  useEffect(() => {
    (async () => {
      // 1. Demander la permission
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission de localisation refusée');
        return;
      }

      // 2. Obtenir la position actuelle
      let location = await Location.getCurrentPositionAsync({});
      
      // 3. Mettre à jour le store pour que le BookingSheet affiche "Position actuelle"
      setPickup({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    })();
  }, []);

  return (
    <GestureHandlerRootView className="flex-1">
      <View className="flex-1" style={{ backgroundColor: colors.background }}>
        <Map />
        <BookingSheet />
      </View>
    </GestureHandlerRootView>
  );
}