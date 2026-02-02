import { Button, StyleSheet, Text, View } from 'react-native';

export default function Step1() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hoş Geldin 👋</Text>
      <Text>Bu onboarding ekranı</Text>

      <Button title="Devam Et" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 12,
  },
});
