import { Config } from '@/constants/Config';
import { useMutation } from '@tanstack/react-query';

const GOOGLE_API_KEY = Config.GOOGLE_API_KEY;

export function usePlaceDetails() {
  return useMutation({
    mutationFn: async (placeId: string) => {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=geometry&key=${GOOGLE_API_KEY}`
      );
      const data = await response.json();
      return data.result.geometry.location; // Retourne { lat, lng }
    },
  });
}