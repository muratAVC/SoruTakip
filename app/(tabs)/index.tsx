import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const [kalanGun, setKalanGun] = useState<number | null>(null);
  const [isim,setIsim]=useState('');

  useEffect(() => {
    const hesapla = async () => {
      const tarih = await AsyncStorage.getItem('yksTarih');
     //ben ekledim
      const adSoyad = await AsyncStorage.getItem('adSoyad');
      if(adSoyad){
        setIsim(adSoyad);
      }else{
        isim=="adı"
      }
//ben ekledim

      if (!tarih) return;

      const bugun = new Date();
      const sinav = new Date(tarih);

      const fark = Math.ceil(
        (sinav.getTime() - bugun.getTime()) / (1000 * 60 * 60 * 24)
      );

      setKalanGun(fark);
    };

    hesapla();
  }, []);

  return (
    <View style={styles.container}>
      {/* ALT BİLGİ PANELİ */}
      <View style={styles.infoPanel}>
        <Text style={styles.infoTitle}>🎯 YKS’ye Kalan</Text>
        <Text style={styles.infoAd}>{isim
          }</Text>
        <Text style={styles.infoValue}>
          {kalanGun !== null ? `${kalanGun} gün` : '—'}
        </Text>
      </View>

      {/* BUTONLAR */}
      <View style={styles.grid}>
        <MenuButton
          title="📘 Soru Takip"
          onPress={() => router.push('/(tabs)/soru')}
        />
        <MenuButton
          title="📅 Günlük Ders"
          onPress={() => router.push('/(tabs)/ders')}
        />
        <MenuButton
          title="🎯 Hedefler"
          onPress={() => router.push('/(tabs)/hedef')}
        />
        <MenuButton
          title="📊 İstatistik"
          onPress={() => router.push('/(tabs)/istatistik')}
        />
      </View>
    </View>
  );
}

function MenuButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  infoPanel: {
    backgroundColor: '#2563eb',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  headerRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  infoAd:{
    color:'#873987',
    fontSize:14,
    fontWeight:'500',

  },
  infoTitle: {
    color: '#e0e7ff',
    fontSize: 14,
  },
  infoValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
