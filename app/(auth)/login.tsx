import { ZemoButton } from "@/components/ui/Button";
import { ZemoInput } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { ThemedText } from "@/components/ui/ThemedText";
import { useAuthStore } from "@/hooks/useAuth";
import { useAuthApi } from "@/hooks/useAuthApi";
import { useThemeColors } from "@/hooks/UseThemeColors";
import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function LoginScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { login2FAMutation } = useAuthApi();
  const logout = useAuthStore((state) => state.logout);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    logout();
    console.log("États réinitialisés : prêt pour une nouvelle connexion.");
  }, []);

  const handleLogin = async () => {
    if (!name || !password) {
      Alert.alert("Oups", "Veuillez remplir tous les champs");
      return;
    }

    try {
      console.log("Tentative de connexion pour:", name);
      const result = await login2FAMutation.mutateAsync({
        username: name,
        password: password,
      });

      // --- MODIFICATION ICI ---
      // On attend 100ms que Zustand sauvegarde tempUser
      setTimeout(() => {
        if (result.user?.is_superuser && result.access) {
          router.replace("/(tabs)");
        } else {
          // On utilise le chemin sans le préfixe (auth) pour plus de stabilité
          router.push("/verify-2fa");
        }
      }, 100);
      // ------------------------

    } catch (error: any) {
      console.error("Erreur détaillée:", error);
      Alert.alert(
        "Erreur de connexion",
        error.message || "Problème de connexion au serveur",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          entering={FadeInDown.delay(200).duration(800)}
          className="items-center mb-10"
        >
          <Logo size={90} />
          <ThemedText variant="h1" className="mt-6 text-center">
            Bon retour
          </ThemedText>
          <ThemedText className="text-primary text-center mt-1">
            Accès sécurisé à votre compte ZEMO
          </ThemedText>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(800)}>
          <ZemoInput
            label="Nom d'utilisateur"
            placeholder="ex: abba_237"
            icon="person-outline"
            value={name}
            onChangeText={setName}
          />
          <ZemoInput
            label="Mot de passe"
            placeholder="••••••••"
            secureTextEntry
            icon="lock-closed-outline"
            value={password}
            onChangeText={setPassword}
          />

          <ZemoButton
            onPress={handleLogin}
            title={login2FAMutation.isPending ? "..." : "Se connecter"}
            className={login2FAMutation.isPending ? "bg-primary/20" : ""}
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).duration(800)}
          className="mt-10 flex-row justify-center"
        >
          <ThemedText>Nouveau sur ZEMO ? </ThemedText>
          <Link href="/(auth)/register">
            <ThemedText className="text-primary font-bold">
              Créer un compte
            </ThemedText>
          </Link>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}