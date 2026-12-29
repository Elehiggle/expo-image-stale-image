import { Image } from 'expo-image';
import { useLayoutEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const IMAGES = {
  1: require('./assets/1.png'),
  2: require('./assets/2.png'),
  3: require('./assets/3.png'),
};
type ImageNumber = keyof typeof IMAGES;

const TILES = Array.from({ length: 20 }, (_, index) => index);

export default function App() {
  const [shown, setShown] = useState<ImageNumber>(1);

  // The second update of the same task, like a recycled list cell that gets its
  // final item in a layout effect.
  useLayoutEffect(() => {
    if (shown === 2) {
      setShown(3);
    }
  }, [shown]);

  return (
    <View style={styles.screen}>
      <Text>These images fill the memory cache:</Text>
      <View style={styles.grid}>
        <Image source={IMAGES[1]} cachePolicy="memory-disk" style={styles.tile} />
        <Image source={IMAGES[2]} cachePolicy="memory-disk" style={styles.tile} />
        <Image source={IMAGES[3]} cachePolicy="memory-disk" style={styles.tile} />
      </View>
      <View style={styles.buttons}>
        <Button title="Reset to 1" onPress={() => setShown(1)} />
        <Button title="Show 2, then 3" onPress={() => setShown(2)} />
      </View>
      <Text style={styles.expected}>Every tile below has source {shown}</Text>
      <View style={styles.grid}>
        {TILES.map((tile) => (
          <Image
            key={tile}
            source={IMAGES[shown]}
            cachePolicy="memory-disk"
            style={styles.tile}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: 60, paddingHorizontal: 12, gap: 12, backgroundColor: 'white' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: 64, height: 64 },
  buttons: { flexDirection: 'row', gap: 12 },
  expected: { fontSize: 18, fontWeight: 'bold' },
});
