import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from './ThemedText';
import { useThemeColors } from '@/hooks/UseThemeColors';
import Animated, { FadeIn } from 'react-native-reanimated';

interface LogoProps {
  size?: number;
  showText?: boolean;
}

export function Logo({ size = 80, showText = false }: LogoProps) {
  const colors = useThemeColors();
  
  // On calcule les proportions dynamiquement basées sur la taille
  const containerSize = size;
  const borderRadius = size * 0.3; // Proportionnel pour garder l'aspect "squircle"

  return (
    <Animated.View 
      entering={FadeIn.duration(1000)}
      className="items-center justify-center"
    >
      <View 
        style={{ 
          width: containerSize, 
          height: containerSize, 
          borderRadius: borderRadius,
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderWidth: 1,
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5
        }}
        className="items-center justify-center"
      >
        {/* Priorité : Image si elle existe, sinon le "Z" stylisé */}
        {/* Remplace 'logo-path' par ton asset réel dans assets/images/ */}
        <Image
          source={require('@/assets/logo.png')} 
          style={{ width: '60%', height: '60%' }}
          contentFit="contain"
          // Si l'image échoue, on peut mettre un fallback
          placeholder={null}
        />
      </View>

      {showText && (
        <ThemedText 
          variant="h1" 
          className="mt-4 tracking-[4px] uppercase font-bold"
          style={{ color: colors.primary }}
        >
          ZEMO
        </ThemedText>
      )}
    </Animated.View>
  );
}