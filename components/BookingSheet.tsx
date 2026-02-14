import React, { useState, useEffect } from 'react';
import { View, ScrollView, Pressable, Dimensions, Alert, ActivityIndicator, TextInput } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, interpolate, Extrapolate } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './ui/ThemedText';
import { ZemoInput } from './ui/Input';
import { VehicleCard } from './ui/VehicleCard';
import { useThemeColors } from '@/hooks/UseThemeColors';
import { useLocationStore } from '@/hooks/useDestination';
import { useReverseGeocoding } from '@/hooks/useReverseGeocoding';
import { usePlaceSearch } from '@/hooks/usePlaceSearch';
import { usePlaceDetails } from '@/hooks/useGeocoding';
import { PlaceSuggestions } from './ui/PlaceSuggestions';
import { useAuthApi } from '@/hooks/useAuthApi';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export function BookingSheet() {
  const colors = useThemeColors();
  const { pickup, setPickup, destination, setDestination, distance, selectedVehicle, setSelectedVehicle, applyMagicPreview, magicPrice } = useLocationStore();
  const { createRideMutation, analyzeRideTextMutation } = useAuthApi(); // Import de la nvle mutation
  
  const [pickupInput, setPickupInput] = useState("");
  const [destInput, setDestInput] = useState("");
  const [activeSearch, setActiveSearch] = useState<'pickup' | 'dest' | null>(null);
  
  // -- AJOUT POUR LE TEXTE MAGIQUE --
  const [magicText, setMagicText] = useState("");
  const [isMagicMode, setIsMagicMode] = useState(false); // Toggle entre le mode classique et magique

  const { data: addrPickup } = useReverseGeocoding(pickup);
  const { data: addrDest } = useReverseGeocoding(destination);
  const { data: suggestions } = usePlaceSearch(activeSearch === 'pickup' ? pickupInput : destInput);
  const { mutateAsync: getCoords } = usePlaceDetails();

  useEffect(() => { if (pickup && activeSearch !== 'pickup') setPickupInput(pickup.address || addrPickup || "Position actuelle"); }, [addrPickup, pickup]);
  useEffect(() => { if (destination && activeSearch !== 'dest') setDestInput(destination.address || addrDest || ""); }, [addrDest, destination]);

  // -- FONCTION MAGIQUE --
  const handleMagicAnalysis = async () => {
    if (!magicText.trim()) return Alert.alert("Erreur", "Veuillez décrire votre trajet.");
    try {
      const response = await analyzeRideTextMutation.mutateAsync({ description: magicText });
      if (response.status === "success") {
        applyMagicPreview(response.preview);
        setIsMagicMode(false); // On repasse en mode normal pour qu'il puisse valider visuellement
      }
    } catch (e: any) {
      Alert.alert("Erreur", e.message);
    }
  };

  const handleBooking = async () => {
    if (!pickup || !destination) return Alert.alert("Erreur", "Sélectionnez un trajet");
    try {
      await createRideMutation.mutateAsync({
        pickup_lat: pickup.latitude,
        pickup_lng: pickup.longitude,
        pickup_description: pickupInput,
        dropoff_lat: destination.latitude,
        dropoff_lng: destination.longitude,
        additionnal_info: `Véhicule: ${selectedVehicle}, Distance: ${distance}km, Mode AI`,
      });
      Alert.alert("Succès", "Course envoyée au chauffeur !");
    } catch (e: any) { Alert.alert("Erreur", e.message); }
  };

  const translateY = useSharedValue(-420); // J'ai monté un peu le sheet pour faire de la place
  const context = useSharedValue({ y: 0 });
  const gesture = Gesture.Pan()
    .onStart(() => { context.value = { y: translateY.value }; })
    .onUpdate((e) => { translateY.value = Math.max(e.translationY + context.value.y, -SCREEN_HEIGHT + 150); })
    .onEnd(() => { translateY.value = translateY.value > -500 ? withSpring(-420) : withSpring(-SCREEN_HEIGHT + 150); });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    borderRadius: interpolate(translateY.value, [-SCREEN_HEIGHT + 150, -420], [0, 40], Extrapolate.CLAMP),
  }));

  // Calcul prix (Priorité au prix magique si disponible, sinon calcul basique)
  const getPrice = (base: number) => magicPrice ? magicPrice : (distance ? Math.round(base + (distance * 150)) : base);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[{ backgroundColor: colors.card, position: 'absolute', top: SCREEN_HEIGHT, left: 0, right: 0, height: SCREEN_HEIGHT, elevation: 20 }, animatedStyle]} className="px-6 pt-3">
        <View className="w-12 h-1.5 bg-zinc-800 self-center rounded-full mb-6 opacity-50" />
        
        {/* Toggle Mode Classique / Magic */}
        <View className="flex-row mb-6 bg-zinc-800/50 p-1 rounded-2xl">
          <Pressable onPress={() => setIsMagicMode(false)} className={`flex-1 py-3 items-center rounded-xl ${!isMagicMode ? 'bg-zinc-700' : ''}`}>
            <ThemedText className="font-bold">Classique</ThemedText>
          </Pressable>
          <Pressable onPress={() => setIsMagicMode(true)} className={`flex-1 py-3 items-center rounded-xl flex-row justify-center ${isMagicMode ? 'bg-primary' : ''}`}>
             <Ionicons name="sparkles" size={16} color={isMagicMode ? 'black' : colors.primary} style={{marginRight: 6}} />
            <ThemedText className={`font-bold ${isMagicMode ? 'text-black' : ''}`}>Express AI</ThemedText>
          </Pressable>
        </View>

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 200 }}>
          
          {isMagicMode ? (
            // --- MODE MAGIQUE (TEXTE) ---
            <View className="mb-4">
              <ThemedText className="mb-3 opacity-70">Décrivez votre trajet comme si vous parliez à un humain :</ThemedText>
              <TextInput
                multiline
                numberOfLines={4}
                value={magicText}
                onChangeText={setMagicText}
                placeholder="Ex: Je suis au carrefour Ndokotti, je veux me rendre au carrefour Yassa à moto"
                placeholderTextColor="#666"
                style={{ backgroundColor: '#1E1E1E', color: 'white', padding: 16, borderRadius: 16, height: 120, textAlignVertical: 'top' }}
              />
              <Pressable 
                disabled={analyzeRideTextMutation.isPending} 
                className="bg-zinc-700 border border-primary/30 h-14 rounded-2xl items-center justify-center mt-4 flex-row" 
                onPress={handleMagicAnalysis}
              >
                {analyzeRideTextMutation.isPending ? <ActivityIndicator color={colors.primary} /> : (
                  <>
                    <Ionicons name="flash" size={20} color={colors.primary} style={{marginRight: 8}} />
                    <ThemedText className="text-white font-bold">Analyser le trajet</ThemedText>
                  </>
                )}
              </Pressable>
            </View>
          ) : (
            // --- MODE CLASSIQUE ---
            <View>
              <ZemoInput value={pickupInput} placeholder="Départ" icon="location-sharp" onChangeText={t => {setPickupInput(t); setActiveSearch('pickup');}} onFocus={() => setActiveSearch('pickup')} />
              <View className="mt-4">
                <ZemoInput value={destInput} placeholder="Destination" icon="flag-sharp" onChangeText={t => {setDestInput(t); setActiveSearch('dest');}} onFocus={() => setActiveSearch('dest')} />
              </View>
              {activeSearch && suggestions && <PlaceSuggestions data={suggestions} onSelect={async (item) => {
                 const d = await getCoords(item.place_id);
                 const coords = { latitude: d.lat, longitude: d.lng, address: item.description };
                 if (activeSearch === 'pickup') { setPickup(coords); setPickupInput(item.description); }
                 else { setDestination(coords); setDestInput(item.description); }
                 setActiveSearch(null);
              }} />}
            </View>
          )}

          {/* Véhicules et Bouton réserver s'affichent tout le temps (ou juste en mode classique) */}
          {!isMagicMode && (
            <>
              <ThemedText className="mt-8 mb-4 font-bold text-xs opacity-40">VÉHICULES DISPONIBLES</ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-2">
                <VehicleCard label="Zemo Moto" price={String(getPrice(400))} icon="bicycle" active={selectedVehicle === 'Zemo Moto'} onPress={() => setSelectedVehicle('Zemo Moto')} />
                <VehicleCard label="Zemo Taxi" price={String(getPrice(1000))} icon="car-sport" active={selectedVehicle === 'Zemo Taxi'} onPress={() => setSelectedVehicle('Zemo Taxi')} />
              </ScrollView>

              <Pressable disabled={createRideMutation.isPending} className="bg-primary h-16 rounded-2xl items-center justify-center mt-8" onPress={handleBooking}>
                {createRideMutation.isPending ? <ActivityIndicator color="black" /> : <ThemedText className="text-black font-black text-lg">VALIDER LA COURSE</ThemedText>}
              </Pressable>
            </>
          )}
        </ScrollView>
      </Animated.View>
    </GestureDetector>
  );
}