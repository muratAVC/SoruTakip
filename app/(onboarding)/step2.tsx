import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step2() {
  const [alan, setAlan] = useState<'sayisal' | 'ea' | null>(null);

  const devamEt = async () => {
    if (!alan) {
      alert('Lütfen alan seçiniz');
      return;
    }

    await AsyncStorage.setItem('alan', alan);

    router.push('/(onboarding)/step3');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Akademik Profil</Text>
      <Text style={styles.subtitle}>Hangi alandan hazırlanıyorsun?</Text>

      <TouchableOpacity
        style={[
          styles.card,
          alan === 'sayisal' && styles.activeCard,
        ]}
        onPress={() => setAlan('sayisal')}
      >
        <Text style={styles.cardText}>📐 Sayısal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.card,
          alan === 'ea' && styles.activeCard,
        ]}
        onPress={() => setAlan('ea')}
      >
        <Text style={styles.cardText}>📊 Eşit Ağırlık</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={devamEt}>
        <Text style={styles.buttonText}>Devam Et →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  card: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  activeCard: {
    borderColor: '#2563eb',
    backgroundColor: '#eef2ff',
  },
  cardText: {
    fontSize: 18,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
