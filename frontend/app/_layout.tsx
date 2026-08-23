import { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, CormorantGaramond_400Regular, CormorantGaramond_500Medium_Italic } from '@expo-google-fonts/cormorant-garamond';
import { Sarabun_300Light } from '@expo-google-fonts/sarabun';
import { CourierPrime_400Regular } from '@expo-google-fonts/courier-prime';
import { colors } from '../src/theme/tokens';
import { checkLivez } from '../services/health';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    CormorantGaramond_400Regular,
    CormorantGaramond_500Medium_Italic,
    Sarabun_300Light,
    CourierPrime_400Regular,
  });

  useEffect(() => {
    const pingBackend = async () => {
      try {
        const data = await checkLivez();
        console.log('Backend is UP:', data);
      } catch (error) {
        console.warn('Backend is unreachable:', error);
      }
    };
    pingBackend();
  }, []);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'slide_from_right' }} />
    </SafeAreaProvider>
  );
}