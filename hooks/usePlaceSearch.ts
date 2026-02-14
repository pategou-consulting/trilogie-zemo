import { Config } from '@/constants/Config';
import { useQuery } from '@tanstack/react-query';

const GOOGLE_API_KEY = Config.GOOGLE_API_KEY;

export function usePlaceSearch(query: string) {
  return useQuery({
    queryKey: ['places', query],
    queryFn: async () => {
      if (query.length < 3) return [];
      
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${query}&key=${GOOGLE_API_KEY}&language=fr&components=country:cm` // 'country:cm' restreint au Cameroun
      );
      const data = await response.json();
      return data.predictions;
    },
    enabled: query.length >= 3,
  });
}