import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import shows from '../schedule.json';

export default function Schedule() {
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.schedule}>
      <Text accessibilityRole="header" style={styles.heading}>Festival schedule</Text>
      {shows.map(show => (
        <View key={show.id}>
          <Link href={`/event/${show.id}`} style={styles.artist}>{show.artist}</Link>
          <Text>{show.time} · {show.stage}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  schedule: { padding: 24, gap: 24 },
  heading: { fontSize: 30, fontWeight: '700' },
  artist: { fontSize: 20, textDecorationLine: 'underline', paddingVertical: 10 },
});
