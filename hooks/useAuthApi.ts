import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuthStore } from "./useAuth";
import { Config } from "@/constants/Config";

export function useAuthApi() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const setTempAuth = useAuthStore((state) => state.setTempAuth);
  
  const token = useAuthStore((state) => state.token); 

  const registerMutation = useMutation({
    mutationFn: async (formData: any) => {
      const response = await fetch(`${Config.API_URL}/api/auth/users/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Réponse serveur invalide. Vérifiez vos informations.");
      }

      const data = await response.json();
      if (!response.ok) {
        const errorMsg = typeof data === 'object' 
          ? Object.values(data).flat().join(' ') 
          : "Erreur lors de l'inscription";
        throw new Error(errorMsg);
      }
      return data;
    },
  });

  const login2FAMutation = useMutation({
    mutationFn: async (credentials: any) => {
      const response = await fetch(`${Config.API_URL}/api/auth/login-2fa/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Le serveur a renvoyé du HTML. Vérifiez l'URL login-2fa.");
      }

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Identifiants invalides");
      return data;
    },
    onSuccess: (data) => {
      // Cas du SUPERUSER
      if (data.user?.is_superuser && data.access) {
        setAuth(data.access, data.user);
      } else {
        // --- MODIFICATION ICI ---
        // Ton API renvoie { user_id: 9, step: "2fa_required" }
        // On crée un objet tempUser qui contient l'ID attendu par verify-2fa
        const tempUserData = {
          id: data.user_id, // On mappe user_id sur id
          email: data.email || "votre email", // On prévoit au cas où l'email arrive
          ...data
        };
        setTempAuth(tempUserData);
        console.log("Données temporaires stockées:", tempUserData);
      }
    },
  });

  const verify2FAMutation = useMutation({
    mutationFn: async (verifyData: { user_id: number; code: string }) => {
      const response = await fetch(`${Config.API_URL}/api/auth/verify-2fa/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(verifyData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Code de vérification invalide");
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.access, data.user);
    },
  });

  const createRideMutation = useMutation({
    mutationFn: async (rideData: {
      pickup_lat: number;
      pickup_lng: number;
      pickup_description: string;
      dropoff_lat: number;
      dropoff_lng: number;
      additionnal_info: string;
    }) => {
      const response = await fetch(`${Config.API_URL}/api/ride/`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({ driver: 0, ...rideData }), 
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.detail || "Erreur lors de la création de la course");
      }
      return data;
    },
  });

  const analyzeRideTextMutation = useMutation({
    mutationFn: async (textData: { description: string }) => {
      const response = await fetch(`${Config.API_URL}/api/ai/text-preview/`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(textData), 
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.detail || "Erreur lors de l'analyse de votre demande");
      }
      return data;
    },
  });

  const getProfile = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await fetch(`${Config.API_URL}/api/auth/users/me/`, {
        method: "GET",
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
      });

      if (!response.ok) throw new Error("Impossible de récupérer le profil");
      return response.json();
    },
    enabled: !!token, 
  });

  return {
    registerMutation,
    login2FAMutation,
    verify2FAMutation,
    createRideMutation, 
    analyzeRideTextMutation,
    getProfile
  };
}