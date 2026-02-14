import { create } from 'zustand'; 
import { useMutation } from '@tanstack/react-query';
import { Config } from '@/constants/Config';

const GOOGLE_API_KEY = Config.GOOGLE_API_KEY;

interface LocationState {
  pickup: { latitude: number; longitude: number; address?: string } | null;
  destination: { latitude: number; longitude: number; address?: string } | null;
  distance: number | null;
  duration: number | null;
  selectedVehicle: string;
  magicPrice: number | null; // Pour stocker le prix estimé par l'IA
  setPickup: (coords: { latitude: number; longitude: number; address?: string } | null) => void;
  setDestination: (coords: { latitude: number; longitude: number; address?: string } | null) => void;
  setRideMetrics: (distance: number, duration: number) => void;
  setSelectedVehicle: (vehicle: string) => void;
  applyMagicPreview: (previewData: any) => void; // Nouvelle fonction magique
}

export const useLocationStore = create<LocationState>((set) => ({
  pickup: null,
  destination: null,
  distance: null,
  duration: null,
  selectedVehicle: 'Zemo Moto',
  magicPrice: null,
  setPickup: (coords) => set({ pickup: coords }),
  setDestination: (coords) => set({ destination: coords }),
  setRideMetrics: (distance, duration) => set({ distance, duration }),
  setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  
  // -- AJOUT : APPUIE SUR LE BOUTON MAGIQUE --
  applyMagicPreview: (preview) => {
    set({
      pickup: { latitude: preview.pickup_lat, longitude: preview.pickup_lng, address: preview.pickup_description },
      destination: { latitude: preview.dropoff_lat, longitude: preview.dropoff_lng, address: preview.dropoff_description },
      distance: preview.distance_km,
      magicPrice: preview.price_estimate,
      selectedVehicle: preview.vehicle_type === "MOTO" ? "Zemo Moto" : "Zemo Taxi",
    });
  }
}));

export function usePlaceDetails() {
  return useMutation({
    mutationFn: async (placeId: string) => {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=geometry&key=${GOOGLE_API_KEY}`
      );
      const data = await response.json();
      if (!data.result || !data.result.geometry) throw new Error("Erreur coordonnées");
      return data.result.geometry.location;
    },
  });
}