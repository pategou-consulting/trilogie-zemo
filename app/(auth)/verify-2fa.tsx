import { ZemoButton } from "@/components/ui/Button";
import { ZemoInput } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { ThemedText } from "@/components/ui/ThemedText";
import { useThemeColors } from "@/hooks/UseThemeColors";
import { useAuthStore } from "@/hooks/useAuth";
import { useAuthApi } from "@/hooks/useAuthApi";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function Verify2FAScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { verify2FAMutation } = useAuthApi();
  const tempUser = useAuthStore((state) => state.tempUser);
  const logout = useAuthStore((state) => state.logout);
  const [code, setCode] = useState("");

  const handleVerify = async () => {
    const currentUser = useAuthStore.getState().tempUser;

    if (!code) return Alert.alert("Erreur", "Entrez le code reçu.");
    
    // On vérifie id (format objet user) OU user_id (format direct API)
    const userId = currentUser?.id || currentUser?.user_id;

    if (!userId) {
      Alert.alert("Session expirée", "ID utilisateur introuvable. Reconnectez-vous.");
      handleBackToLogin();
      return;
    }

    try {
      await verify2FAMutation.mutateAsync({
        user_id: userId,
        code: code.trim(),
      });
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Code invalide", error.message || "Vérifiez votre code.");
    }
  };

  const handleBackToLogin = () => {
    logout();
    router.replace("/(auth)/login" as any);
  };

  // --- MODIFICATION DE LA CONDITION DU LOADER ---
  // On laisse passer si on a au moins l'ID pour travailler
  if (!tempUser || (!tempUser.id && !tempUser.user_id)) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <ThemedText className="mt-4">Initialisation sécurisée...</ThemedText>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: "center" }}>
        <Animated.View entering={FadeInUp.duration(600)} className="items-center mb-8">
          <Logo size={80} />
          <ThemedText variant="h1" className="mt-4 text-center">Vérification</ThemedText>
          <ThemedText className="text-secondary text-center mt-2">
            Entrez le code envoyé à : {"\n"}
            <ThemedText className="font-bold text-primary">
              {tempUser?.email || "votre adresse email"}
            </ThemedText>
          </ThemedText>
        </Animated.View>

        <ZemoInput
          label="Code de sécurité"
          placeholder="Code à 6 chiffres"
          icon="shield-checkmark-outline"
          keyboardType="number-pad"
          value={code}
          onChangeText={setCode}
          maxLength={6}
        />

        <View className="mt-8">
          <ZemoButton
            onPress={handleVerify}
            title={verify2FAMutation.isPending ? "..." : "Confirmer le code"}
            className={verify2FAMutation.isPending ? "bg-primary/20 opacity-50" : ""}
          />

          <View className="mt-4">
            <ZemoButton
              onPress={handleBackToLogin}
              title="Retourner à la connexion"
              className="bg-transparent border border-primary min-h-[50px] text-primary"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}