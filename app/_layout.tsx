import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Ana Sayfa' }} />
      <Tabs.Screen name="soru" options={{ title: 'Sorular' }} />
      <Tabs.Screen name="ders" options={{ title: 'Ders' }} />
      <Tabs.Screen name="hedef" options={{ title: 'Hedefler' }} />
      <Tabs.Screen name="istatistik" options={{ title: 'İstatistik' }} />
    </Tabs>
  );
}
