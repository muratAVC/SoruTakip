import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

export default function Index() {
  const [hazir, setHazir] = useState(false);
  const [onboarding, setOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    const kontrol = async () => {
      AsyncStorage.removeItem('onboardingCompleted');//geçici olarar burada eğer ilk ekran açılmasın istiyorsan bu lalsın
      const tamamlandi = await AsyncStorage.getItem('onboardingCompleted');
      setOnboarding(tamamlandi === 'true');
      setHazir(true);
    };
    kontrol();
  }, []);

  if (!hazir) return null;

  if (onboarding) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(onboarding)/step1" />;
}
