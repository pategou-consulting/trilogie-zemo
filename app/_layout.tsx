import { useEffect, useState } from 'react';
import { useRouter, useSegments, Stack } from 'expo-router';
import { useAuthStore } from '@/hooks/useAuth';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import "../global.css"
const queryClient = new QueryClient();

export default function RootLayout() {
  const token = useAuthStore((state) => state.token);
  const tempUser = useAuthStore((state) => state.tempUser);
  const segments = useSegments();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    if (!isMounted) return;

    const timeout = setTimeout(() => {
      const inAuthGroup = segments[0] === '(auth)';
      const isVerifyPage = (segments as string[]).includes('verify-2fa');
      if (token && inAuthGroup) {
        router.replace('/(tabs)' as any);
      } 
      else if (!token && tempUser) {
        if (!isVerifyPage) {
           router.replace('/(auth)/verify-2fa' as any);
        }
      }
      else if (!token && !tempUser && !inAuthGroup) {
        router.replace('/(auth)/login' as any);
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [token, tempUser, segments, isMounted]);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
      </Stack>
    </QueryClientProvider>
  );
}