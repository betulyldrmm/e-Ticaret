import { useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    ImageSourcePropType,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './TestScreenStyles'; // Ayrı dosyadan import

const { width } = Dimensions.get('window');

// --- TypeScript Tipleri ---
interface SeriesData {
    id: number;
    title: string;
    image: ImageSourcePropType;
    questionCount: number;
    color: string;
}

// --- Dizi Verileri ---
const seriesData: SeriesData[] = [
    {
        id: 1,
        title: 'Aşk-ı Memnu',
        image: require('../assets/images/askiMemnu.jpg'), 
        questionCount: 25,
        color: '#8B4789',
    },
    {
        id: 2,
        title: 'Kuruluş Osman',
        image: require('../assets/images/kurulus.jpg'), 
        questionCount: 30,
        color: '#C17817',
    },
    {
        id: 3,
        title: 'Kızılcık Şerbeti',
        image: require('../assets/images/kizilcik.jpg'), 
        questionCount: 20,
        color: '#B8255F',
    },
    {
        id: 4,
        title: 'Yaprak Dökümü',
        image: require('../assets/images/yaprakD.jpg'), 
        questionCount: 28,
        color: '#2C5F2D',
    },
    {
        id: 5,
        title: 'Muhteşem Yüzyıl',
        image: require('../assets/images/muhtesemY.jpg'), 
        questionCount: 35,
        color: '#8B2500',
    },
];

// --- Ana Bileşen ---
const TestScreen: React.FC = () => {
    const router = useRouter(); // ✅ useRouter kullan
    const [selectedMode, setSelectedMode] = useState<'all' | 'individual'>('all');
    
    const handleBack = useCallback(() => {
        router.back(); // ✅ router.back()
    }, [router]);

    const handleStartRandomTest = useCallback(() => {
        console.log('Random test başlatılıyor...');
        router.push({
            pathname: '/QuizGame',
            params: { mode: 'random', seriesId: 'null' }
        });
    }, [router]);

    const handleStartSeriesTest = useCallback((seriesId: number, title: string) => {
        console.log(`${title} testi başlatılıyor...`);
        router.push({
            pathname: '/QuizGame',
            params: { mode: 'series', seriesId: seriesId.toString() }
        });
    }, [router]);

    // Dizi Kartı Bileşeni
    const renderSeriesCard = useCallback(({ item }: { item: SeriesData }) => {
        const scaleAnim = useRef(new Animated.Value(1)).current;

        const handlePressIn = () => {
            Animated.spring(scaleAnim, {
                toValue: 0.95,
                useNativeDriver: true,
            }).start();
        };

        const handlePressOut = () => {
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }).start();
        };

        return (
            <TouchableOpacity
                onPress={() => handleStartSeriesTest(item.id, item.title)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={0.9}
            >
                <Animated.View
                    style={[
                        styles.seriesCard,
                        { transform: [{ scale: scaleAnim }] }
                    ]}
                >
                    <Image source={item.image} style={styles.seriesImage} resizeMode="cover" />
                    <View style={[styles.seriesOverlay, { backgroundColor: item.color + '99' }]}>
                        <Text style={styles.seriesTitle} numberOfLines={2}>
                            {item.title}
                        </Text>
                        <View style={styles.questionBadge}>
                            <Text style={styles.questionCount}>{item.questionCount} Soru</Text>
                        </View>
                    </View>
                </Animated.View>
            </TouchableOpacity>
        );
    }, [handleStartSeriesTest]);

    const keyExtractor = useCallback((item: SeriesData) => item.id.toString(), []);

    const totalQuestions = seriesData.reduce((sum, s) => sum + s.questionCount, 0);

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Test Çöz</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Mode Selector */}
                <View style={styles.modeSelector}>
                    <TouchableOpacity
                        style={[
                            styles.modeButton,
                            selectedMode === 'all' && styles.modeButtonActive
                        ]}
                        onPress={() => setSelectedMode('all')}
                    >
                        <Text style={styles.modeIcon}>🎲</Text>
                        <Text style={[
                            styles.modeText,
                            selectedMode === 'all' && styles.modeTextActive
                        ]}>
                            Karışık Test
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.modeButton,
                            selectedMode === 'individual' && styles.modeButtonActive
                        ]}
                        onPress={() => setSelectedMode('individual')}
                    >
                        <Text style={styles.modeIcon}>📺</Text>
                        <Text style={[
                            styles.modeText,
                            selectedMode === 'individual' && styles.modeTextActive
                        ]}>
                            Dizi Seç
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Karışık Test Modu */}
                {selectedMode === 'all' && (
                    <View style={styles.randomTestContainer}>
                        <View style={styles.randomTestCard}>
                            <View style={styles.randomTestIcon}>
                                <Text style={styles.randomIconText}>🎯</Text>
                            </View>
                            <Text style={styles.randomTestTitle}>
                                Tüm Diziler Karışık Test
                            </Text>
                            <Text style={styles.randomTestDesc}>
                                Bütün dizilerden rastgele sorular gelecek. Bilgini test et!
                            </Text>
                            <View style={styles.statsRow}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>{seriesData.length}</Text>
                                    <Text style={styles.statLabel}>Dizi</Text>
                                </View>
                                <View style={styles.statDivider} />
                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>{totalQuestions}</Text>
                                    <Text style={styles.statLabel}>Soru</Text>
                                </View>
                            </View>
                            <TouchableOpacity
                                style={styles.startButton}
                                onPress={handleStartRandomTest}
                            >
                                <Text style={styles.startButtonText}>Teste Başla</Text>
                                <Text style={styles.startButtonIcon}>→</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Info Cards */}
                        <View style={styles.infoCards}>
                            <View style={[styles.infoCard, { backgroundColor: '#E8F5E9' }]}>
                                <Text style={styles.infoIcon}>⚡</Text>
                                <Text style={styles.infoText}>Hızlı ve eğlenceli</Text>
                            </View>
                            <View style={[styles.infoCard, { backgroundColor: '#FFF3E0' }]}>
                                <Text style={styles.infoIcon}>🏆</Text>
                                <Text style={styles.infoText}>Puan kazan</Text>
                            </View>
                            <View style={[styles.infoCard, { backgroundColor: '#F3E5F5' }]}>
                                <Text style={styles.infoIcon}>📊</Text>
                                <Text style={styles.infoText}>İstatistikleri gör</Text>
                            </View>
                        </View>
                    </View>
                )}

                {/* Bireysel Dizi Modu */}
                {selectedMode === 'individual' && (
                    <View style={styles.seriesListContainer}>
                        <Text style={styles.sectionTitle}>
                            Hangi Diziyi Test Etmek İstersin?
                        </Text>
                        <FlatList
                            data={seriesData}
                            keyExtractor={keyExtractor}
                            renderItem={renderSeriesCard}
                            numColumns={2}
                            columnWrapperStyle={styles.columnWrapper}
                            scrollEnabled={false}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                )}

                <View style={styles.bottomSpacer} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default TestScreen;