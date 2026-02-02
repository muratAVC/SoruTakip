import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Step1() {
  const [adSoyad, setAdSoyad] = useState('');
  const [yas, setYas] = useState('');
  const [sinif, setSinif] = useState('');

  const devamEt = async() => {
    if (!adSoyad || !yas || !sinif) {
      alert('Lütfen tüm alanları doldurun');
      return;
    }

    //ben doldurdum await AsyncStorage.setItem('alan', alan);
    await AsyncStorage.setItem('adSoyad',adSoyad);
    await AsyncStorage.setItem('yas',yas);
    await AsyncStorage.setItem('sinif',sinif);
    
    //ben

    // Şimdilik sadece ilerliyoruz
    router.push('/(onboarding)/step2');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hoş Geldin 👋</Text>
      <Text style={styles.subtitle}>
        Seni biraz tanıyalım, sonra başlayalım
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ad Soyad"
        value={adSoyad}
        onChangeText={setAdSoyad}
      />

      <TextInput
        style={styles.input}
        placeholder="Yaş"
        keyboardType="number-pad"
        value={yas}
        onChangeText={setYas}
      />

      <TextInput
        style={styles.input}
        placeholder="Sınıf (örn: 12)"
        value={sinif}
        onChangeText={setSinif}
      />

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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
