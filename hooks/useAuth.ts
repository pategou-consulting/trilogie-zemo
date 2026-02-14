import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// On rend les propriétés optionnelles avec "?" car l'étape 2FA 
// ne renvoie pas toujours tout (username, phone, etc.)
interface User {
  id: number;
  username?: string;
  email?: string;
  phone?: string;
  is_superuser?: boolean;
  user_id?: number; // On ajoute user_id pour matcher la réponse brute de l'API
}

interface AuthState {
  token: string | null;
  user: User | null;
  tempUser: User | null;
  setAuth: (token: string, user?: User | null) => void;
  setTempAuth: (user: any) => void; // "any" ici pour accepter la réponse brute de l'API
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      tempUser: null,
      
      setAuth: (token, user = null) => 
        set({ token, user, tempUser: null }),

      setTempAuth: (userData) => 
        set({ tempUser: userData }),

      logout: () => 
        set({ token: null, user: null, tempUser: null }),
    }),
    { 
      name: 'zemo-auth-storage', 
      storage: createJSONStorage(() => AsyncStorage) 
    }
  )
);