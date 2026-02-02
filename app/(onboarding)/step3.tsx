import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step3() {
  const [alan, setAlan] = useState<string | null>(null);
  const [yksTarih, setYksTarih] = useState<Date>(new Date(2025, 5, 15));
  const [pickerAcik, setPickerAcik] = useState(false);

  useEffect(() => {
    const yukle = async () => {
      const kayitliAlan = await AsyncStorage.getItem('alan');
      setAlan(kayitliAlan);
    };
    yukle();
  }, []);

  const bitir = async () => {
    await AsyncStorage.setItem('yksTarih', yksTarih.toISOString());
    await AsyncStorage.setItem('onboardingCompleted', 'true');

    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Son Adım 🎯</Text>
      <Text style={styles.subtitle}>YKS tarihini seç</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Alan</Text>
        <Text style={styles.value}>
          {alan === 'sayisal' ? 'Sayısal' : 'Eşit Ağırlık'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.card}
        onPress={() => setPickerAcik(true)}
      >
        <Text style={styles.label}>YKS Tarihi</Text>
        <Text style={styles.value}>
          {yksTarih.toLocaleDateString('tr-TR')}
        </Text>
      </TouchableOpacity>

      {pickerAcik && (
        <DateTimePicker
          value={yksTarih}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, date) => {
            setPickerAcik(false);
            if (date) setYksTarih(date);
          }}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={bitir}>
        <Text style={styles.buttonText}>Başla 🚀</Text>
      </TouchableOpacity>
    </View>
  );

}

const styles=StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#888',
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#16a34a',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
  },
});
