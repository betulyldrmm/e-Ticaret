import { StyleSheet } from 'react-native';

// Tema Renkleri
const COLORS = {
  PRIMARY_PINK: '#f693d5',
  WHITE: '#ffffff',
  LIGHT_PINK: '#ffd4ec',
  PINK_ACCENT: '#ff69b4',
  DARK_PINK: '#e91e63',
};

export default StyleSheet.create({
  container: {
    backgroundColor: COLORS.PRIMARY_PINK,
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  
  // --- ATLA BUTONU ---
  skipWrapper: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 30,
  },
  skipText: {
    fontSize: 15,
    color: COLORS.WHITE,
    fontWeight: '600',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },

  // --- BAŞLIK ---
  title: {
    color: COLORS.WHITE,
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },

  // --- AÇIKLAMA METNİ ---
  paragraph: {
    color: COLORS.WHITE,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 25,
    textAlign: 'center',
    paddingHorizontal: 10,
    opacity: 0.95,
  },

  // --- ÖZELLİKLER KUTUSU ---
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 24,
    borderRadius: 20,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  infoTitle: {
    fontSize: 22,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'left',
  },
  
  // --- LİSTE ÖĞELERİ ---
  listItem: {
    fontSize: 15,
    color: COLORS.WHITE,
    marginBottom: 10,
    paddingLeft: 0,
    lineHeight: 22,
    fontWeight: '500',
  },

  // --- FOOTER ---
  footerText: {
    color: COLORS.WHITE,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 30,
    fontStyle: 'italic',
    opacity: 0.85,
  },
});