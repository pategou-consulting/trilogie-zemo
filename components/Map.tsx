import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import { useMapTheme } from '@/hooks/useMapTheme';
import { useLocationStore } from '@/hooks/useDestination';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { Config } from '@/constants/Config';

export const Map = () => {
  const mapRef = useRef<MapView>(null);
  const mapStyle = useMapTheme();
  const colors = useThemeColors();
  const colorScheme = useColorScheme();
  const { pickup, destination, setPickup, setDestination, setRideMetrics } = useLocationStore();

  useEffect(() => {
    if (pickup && destination) {
      mapRef.current?.fitToCoordinates([pickup, destination], {
        edgePadding: { top: 70, right: 70, bottom: 400, left: 70 },
        animated: true,
      });
    }
  }, [pickup, destination]);

  return (
    <View className="flex-1">
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFillObject}
        initialRegion={{ latitude: 3.848, longitude: 11.502, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
        customMapStyle={mapStyle}
        showsUserLocation={true}
        userInterfaceStyle={colorScheme ?? 'light'} 
      >
        {pickup && destination && (
          <MapViewDirections
            origin={pickup}
            destination={destination}
            apikey={Config.GOOGLE_API_KEY}
            strokeWidth={4}
            strokeColor={colors.primary} 
            onReady={(result) => setRideMetrics(result.distance, result.duration)}
          />
        )}
        {pickup && <Marker coordinate={pickup} pinColor="#3B82F6" draggable onDragEnd={(e) => setPickup({ ...pickup, ...e.nativeEvent.coordinate })} />}
        {destination && <Marker coordinate={destination} pinColor={colors.primary} draggable onDragEnd={(e) => setDestination({ ...destination, ...e.nativeEvent.coordinate })} />}
      </MapView>
    </View>
  );
};