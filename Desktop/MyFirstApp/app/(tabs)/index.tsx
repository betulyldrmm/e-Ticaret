import { ImageBackground, StyleSheet, View } from 'react-native';

const resim = require('../../assets/images/resim.jpg');

export default function BongodiziAnaEkran() {
  return (
    <ImageBackground 
      source={resim}
      style={styles.backgroundImage}
      resizeMode="cover"  // Resmi ekrana göre kırpar, bozulma yapmaz
    >
      <View style={styles.overlay}>
        
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },

  // İstersen arka planın üstüne hafif bir karartı efekti de ekleyebilirsin
  overlay: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)', 
    padding: 20,
    borderRadius: 10,
  },

  baslik: {
    color: '#000',
    fontSize: 32,
    fontWeight: 'bold',
  }
});
