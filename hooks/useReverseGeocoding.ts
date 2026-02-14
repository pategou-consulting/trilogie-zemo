// hooks/useReverseGeocoding.ts
import { useQuery } from '@tanstack/react-query';
import * as Location from 'expo-location';

export function useReverseGeocoding(coords: { latitude: number, longitude: number } | null) {
  return useQuery({
    queryKey: ['address', coords?.latitude, coords?.longitude],
    queryFn: async () => {
      if (!coords) return null;
      const result = await Location.reverseGeocodeAsync(coords);
      if (result.length > 0) {
        const { street, city, name } = result[0];
        return `${name || street}, ${city}`;
      }
      return "Adresse inconnue";
    },
    enabled: !!coords,
  });
}