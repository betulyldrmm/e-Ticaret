import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_SIZE = width * 0.35;
const ITEM_SPACING = 8;

// Tema Renkleri
const Colors = {
  softPink: '#FFEDF4',
  mediumPink: '#FFB8D7',
  hotPink: '#FF69B4',
  darkText: '#4A234A',
  white: '#FFFFFF',
  shadow: 'rgba(255, 105, 180, 0.15)',
};

// Gölge yardımcı fonksiyonu
const createShadow = (elevation = 4) => ({
  ...Platform.select({
    ios: {
      shadowColor: Colors.hotPink,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 3,
    },
    android: {
      elevation,
    },
  }),
});

export const styles = StyleSheet.create({
  // --- Temel Yapı ---
  safeArea: {
    flex: 1,
    backgroundColor: Colors.softPink,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  
  // --- Üst Bar ---
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 5 : 5,
    paddingBottom: 10,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.mediumPink,
    ...createShadow(2),
  },
  menuButton: {
    padding: 5,
    minWidth: 34,
    minHeight: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: Colors.darkText,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.darkText,
    letterSpacing: 1,
    ...Platform.select({
      ios: {
        fontFamily: 'System',
      },
      android: {
        fontFamily: 'sans-serif-medium',
      },
    }),
  },
  headerSpacer: {
    width: 34,
  },

  // --- İçerik Bölümleri ---
  sectionContainer: {
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.darkText,
    marginLeft: 20,
    marginBottom: 10,
    ...Platform.select({
      ios: {
        fontFamily: 'System',
      },
      android: {
        fontFamily: 'sans-serif-medium',
      },
    }),
  },
  
  // --- Yatay Liste ---
  horizontalListContent: {
    paddingHorizontal: 12,
  },
  
  // --- İçerik Kutuları (Dizi/Film) ---
  itemBox: {
    width: ITEM_SIZE,
    height: ITEM_SIZE * 1.6,
    marginHorizontal: ITEM_SPACING,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.mediumPink,
    ...createShadow(4),
  },
  itemImage: {
    width: '100%',
    height: '80%',
    backgroundColor: Colors.softPink,
  },
  itemTitle: {
    padding: 10,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
    color: Colors.darkText,
    lineHeight: 16,
  },

  // --- Oyun Linkleri ---
  gameSectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.hotPink,
    marginLeft: 20,
    marginTop: 25,
    marginBottom: 15,
    ...Platform.select({
      ios: {
        fontFamily: 'System',
      },
      android: {
        fontFamily: 'sans-serif-medium',
      },
    }),
  },
  gameLinkContainer: {
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    marginHorizontal: 15,
    borderRadius: 12,
    ...createShadow(2),
  },
  gameLink: {
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: Colors.mediumPink,
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameLinkText: {
    fontSize: 16,
    color: Colors.darkText,
    fontWeight: '500',
    marginLeft: 10,
    flex: 1,
  },
  linkIcon: {
    fontSize: 22,
    width: 30,
    textAlign: 'center',
  },
  
  // --- Yardımcı Stiller ---
  bottomSpacer: {
    height: 50,
  },
});