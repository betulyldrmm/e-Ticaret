import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './About.js';
// 1. ADIM: Rota tiplerini import edin. Lütfen bu yolu projenizdeki gerçek yolla değiştirin.
import { RootStackParamList } from './src/types/RootStackParamList';

// useNavigation hook'unu doğru tiplerle kullanmak için fonksiyonu tiplendiriyoruz.
export default function AboutScreen() {
  // 2. ADIM: useNavigation hook'unu tiplendirin.
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Skip Button */}
      <View style={styles.skipWrapper}>
        {/* navigation.navigate('About2') artık tanımlanan tip içinde geçerli. */}
        <TouchableOpacity onPress={() => navigation.navigate('About2')}>
          <Text style={styles.skipText}>Atla</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>BingoDizi’ye Hoş Geldin!</Text>

      {/* Main Paragraph */}
      <Text style={styles.paragraph}>
        BingoDizi, dizi ve film dünyasını daha eğlenceli hâle getiren
        yarışmalar, quizler ve oyunlarla dolu bir eğlence platformudur.{"\n\n"}
        Bilgini test et, arkadaşlarınla kapış ve dizi/film dünyasına farklı bir
        açıdan bak!
      </Text>

      {/* Neler Bulacaksın */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🎬 Bu Ekranda Neler Göreceksin?</Text>

        <Text style={styles.listItem}>• En eğlenceli dizi & film quizleri</Text>
        <Text style={styles.listItem}>• Sessiz sinema ve anlat-bul oyunları</Text>
        <Text style={styles.listItem}>• Hızlı yarışmalar ve rekabet modları</Text>
        <Text style={styles.listItem}>• Arkadaşlarla takım olup yarışma</Text>
      </View>

      {/* Footer */}
      <Text style={styles.footerText}>Hadi başlayalım! 🎬✨</Text>
    </ScrollView>
  );
}