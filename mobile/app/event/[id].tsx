import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, ScrollView } from 'react-native';
import shows from '../../schedule.json';

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const show = shows.find(item => item.id === id);
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        {show?.artist ?? 'Set unavailable'}
      </Text>
      {show && <Text>{show.stage} · {show.time}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 8 },
  title: { fontSize: 24, fontWeight: '700' },
});
