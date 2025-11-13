import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './About.js';

// 1. ADIM: Rota tiplerini import edin. Lütfen bu yolu projenizdeki gerçek yolla değiştirin.
import { RootStackParamList } from './src/types/RootStackParamList';

// useNavigation hook'unu doğru tiplerle kullanmak için fonksiyonu tiplendiriyoruz.
export default function About2Screen() {
  // 2. ADIM: useNavigation hook'unu tiplendirin.
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Skip Button */}
      <View style={styles.skipWrapper}>
        {/* navigation.navigate('Home') artık tanımlanan tip içinde geçerli. */}
        <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')}>
          <Text style={styles.skipText}>Bitir</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>Hazırsan Başlayalım!</Text>

      <Text style={styles.paragraph}>
        BingoDizi’de ister tek başına eğlen, ister arkadaşlarınla yarış!
        Dizi/film bilgin ne seviyede? Bunu öğrenmenin zamanı geldi.{"\n\n"}
        Favori oyunlarını seç, puan topla ve liderlik listesinde yüksel!
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🔥 Özellikler</Text>

        <Text style={styles.listItem}>• Liderlik sıralaması</Text>
        <Text style={styles.listItem}>• Kişisel başarı rozetleri</Text>
        <Text style={styles.listItem}>• Favori yarışmalarını kaydetme</Text>
        <Text style={styles.listItem}>• Günlük görevler</Text>
      </View>

      <Text style={styles.footerText}>Eğlence şimdi başlıyor! 🚀</Text>
    </ScrollView>
  );
}