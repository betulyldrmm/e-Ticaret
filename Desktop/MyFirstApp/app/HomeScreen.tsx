import React, { useCallback, useRef } from 'react';
import {
  Animated,
  FlatList,
  Image,
  ImageSourcePropType,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// ✅ Expo Router'dan useRouter hook'unu import edin
import { useRouter } from 'expo-router';

import { styles } from './HomeStyles';

// --- TypeScript Tipleri ---
interface ContentItem {
  id: string;
  title: string;
  image: ImageSourcePropType;
}

interface GameItem {
  id: number;
  title: string;
  icon: string;
  screen?: string; // Uygulama içi ekran adı
  url?: string;     // Dış bağlantı
}

// --- Veri Modelleri ---
const topSeries: ContentItem[] = [
  { id: 'd1', title: 'Aşk-ı Memnu', image: require('../assets/images/askiMemnu.jpg') },
  { id: 'd2', title: 'Kuruluş Osman', image: require('../assets/images/kurulus.jpg') },
  { id: 'd3', title: 'Kızılcık Şerbeti', image: require('../assets/images/kizilcik.jpg') },
  { id: 'd4', title: 'Yaprak Dökümü', image: require('../assets/images/yaprakD.jpg') },
  { id: 'd5', title: 'Muhteşem Yüzyıl', image: require('../assets/images/muhtesemY.jpg') },
];

const topMovies: ContentItem[] = [
  { id: 'f1', title: 'Müslüm', image: require('../assets/images/muslum.jpg') },
  { id: 'f2', title: 'Ahlat Ağacı', image: require('../assets/images/ahlat.jpg') },
  { id: 'f3', title: 'Bergen', image: require('../assets/images/bergen.jpg') },
  { id: 'f4', title: 'Recep İvedik', image: require('../assets/images/recep.jpg') },
  { id: 'f5', title: 'Organize İşler', image: require('../assets/images/organize.jpg') },
];

const singlePlayerGames: GameItem[] = [
  { 
    id: 1, 
    title: 'Test Çöz', 
    icon: '✏️',
    screen: 'TestScreen'
  },
  { 
    id: 2, 
    title: 'Bu Söz Hangi Karakterden?', 
    icon: '💬',
    screen: 'QuoteGuessScreen' 
  },
];

const teamGames: GameItem[] = [
  { id: 3, title: 'Tabu Olarak Dizi Anlat', icon: '🗣️', screen: 'TabuSeriesScreen' },
  { id: 4, title: 'Tabu Olarak Karakter Anlat', icon: '🧠', screen: 'TabuCharacterScreen' },
  { id: 5, title: 'Takım Yarışı (Açık Uçlu)', icon: '🏆', screen: 'TeamQuizScreen' },
  { id: 6, title: 'Sessiz Sinema Olarak Anlat', icon: '🤫', screen: 'MimeGameScreen' },
  { id: 7, title: 'Karakterleri Çizerek Anlat', icon: '🎨', screen: 'DrawingGameScreen' },
];

// --- Alt Bileşenler ---

interface ContentItemComponentProps {
  item: ContentItem;
  onPress: () => void;
}

const ContentItemComponent: React.FC<ContentItemComponentProps> = React.memo(({ item, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View
        style={[
          styles.itemBox,
          { transform: [{ scale: scaleAnim }] }
        ]}
      >
        <Image
          source={item.image}
          style={styles.itemImage}
          resizeMode="cover"
        />
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.title}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
});

ContentItemComponent.displayName = 'ContentItemComponent';

interface GameLinkProps {
  link: GameItem;
  onPress: () => void;
}

const GameLink: React.FC<GameLinkProps> = React.memo(({ link, onPress }) => (
  <TouchableOpacity
    style={styles.gameLink}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={styles.linkIcon}>{link.icon}</Text>
    <Text style={styles.gameLinkText}>{link.title}</Text>
  </TouchableOpacity>
));

GameLink.displayName = 'GameLink';

// --- Ana Ekran Bileşeni ---
const HomeScreen: React.FC = () => {
  // ✅ useRouter hook'u ile navigation objesi alın
  const router = useRouter();

  const handleOpenMenu = useCallback(() => {
    console.log('Yan Menüyü Aç...');
  }, []);

  const handleContentPress = useCallback((id: string, type: 'series' | 'movie') => {
    console.log(`İçeriğe git: ${id}, Tip: ${type}`);
    // ✅ router.push ile yönlendirme
    router.push({
      pathname: '/ContentDetail',
      params: { id, type }
    });
  }, [router]);

  const handleGamePress = useCallback((game: GameItem) => {
    if (game.url) {
      Linking.openURL(game.url).catch(err =>
        console.error('URL açılamadı', err)
      );
      console.log(`${game.title} için dış URL açılıyor: ${game.url}`);
    } else if (game.screen) {
      console.log(`${game.title} oyununa gidiliyor -> ${game.screen}`);
      
      // ✅ router.push kullanın
      try {
        router.push({
          pathname: `/${game.screen}`,
          params: {
            gameId: game.id.toString(),
            title: game.title
          }
        });
      } catch (error) {
        console.error('Navigasyon hatası:', error);
      }
    } else {
      console.warn(`Oyun bağlantısı geçersiz: ${game.title}`);
    }
  }, [router]);

  const renderSeriesItem = useCallback(({ item }: { item: ContentItem }) => (
    <ContentItemComponent
      item={item}
      onPress={() => handleContentPress(item.id, 'series')}
    />
  ), [handleContentPress]);

  const renderMovieItem = useCallback(({ item }: { item: ContentItem }) => (
    <ContentItemComponent
      item={item}
      onPress={() => handleContentPress(item.id, 'movie')}
    />
  ), [handleContentPress]);

  const keyExtractor = useCallback((item: ContentItem) => item.id, []);

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* Üst Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={handleOpenMenu}
          accessibilityLabel="Menüyü aç"
          accessibilityRole="button"
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>BingoDizi!</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Ana İçerik */}
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Diziler Bölümü */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>En Çok İzlenen Diziler</Text>
          <FlatList
            data={topSeries}
            keyExtractor={keyExtractor}
            renderItem={renderSeriesItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
            initialNumToRender={3}
            maxToRenderPerBatch={2}
            windowSize={5}
          />
        </View>

        {/* Filmler Bölümü */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>En Çok İzlenen Filmler</Text>
          <FlatList
            data={topMovies}
            keyExtractor={keyExtractor}
            renderItem={renderMovieItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
            initialNumToRender={3}
            maxToRenderPerBatch={2}
            windowSize={5}
          />
        </View>

        {/* Tek Kişilik Oyunlar */}
        <Text style={styles.gameSectionTitle}>🎮 Tek Kişilik Oyunlar</Text>
        <View style={styles.gameLinkContainer}>
          {singlePlayerGames.map((link) => (
            <GameLink
              key={link.id}
              link={link}
              onPress={() => handleGamePress(link)}
            />
          ))}
        </View>

        {/* Takım Oyunları */}
        <Text style={styles.gameSectionTitle}>👥 Takım Oyunları</Text>
        <View style={styles.gameLinkContainer}>
          {teamGames.map((link) => (
            <GameLink
              key={link.id}
              link={link}
              onPress={() => handleGamePress(link)}
            />
          ))}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;