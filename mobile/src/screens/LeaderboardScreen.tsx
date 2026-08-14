import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

export default function LeaderboardScreen() {
  // Mock data for demonstration
  const leaderboard = [
    { rank: 1, name: 'Player1', score: 15420, games: 45 },
    { rank: 2, name: 'Player2', score: 12350, games: 38 },
    { rank: 3, name: 'Player3', score: 9870, games: 32 },
    { rank: 4, name: 'Player4', score: 8520, games: 28 },
    { rank: 5, name: 'Player5', score: 7340, games: 25 },
  ];

  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Icon name="trophy" size={32} color="#fbbf24" />
          <Text style={styles.title}>Global Leaderboard</Text>
        </View>

        <Text style={styles.subtitle}>Weekly Rankings • Resets Monday</Text>

        {/* Top 3 Podium */}
        <View style={styles.podium}>
          {/* 2nd Place */}
          {leaderboard[1] && (
            <View style={styles.podiumItem}>
              <LinearGradient
                colors={['#6b7280', '#4b5563']}
                style={[styles.podiumCard, styles.secondPlace]}
              >
                <Text style={styles.medal}>🥈</Text>
                <Text style={styles.podiumRank}>#{leaderboard[1].rank}</Text>
                <Text style={styles.podiumName}>{leaderboard[1].name}</Text>
                <Text style={styles.podiumScore}>
                  {leaderboard[1].score.toLocaleString()}
                </Text>
              </LinearGradient>
            </View>
          )}

          {/* 1st Place */}
          {leaderboard[0] && (
            <View style={styles.podiumItem}>
              <LinearGradient
                colors={['#f59e0b', '#d97706']}
                style={[styles.podiumCard, styles.firstPlace]}
              >
                <Text style={styles.medal}>🏆</Text>
                <Text style={styles.podiumRank}>#{leaderboard[0].rank}</Text>
                <Text style={styles.podiumName}>{leaderboard[0].name}</Text>
                <Text style={styles.podiumScore}>
                  {leaderboard[0].score.toLocaleString()}
                </Text>
              </LinearGradient>
            </View>
          )}

          {/* 3rd Place */}
          {leaderboard[2] && (
            <View style={styles.podiumItem}>
              <LinearGradient
                colors={['#f97316', '#ea580c']}
                style={[styles.podiumCard, styles.thirdPlace]}
              >
                <Text style={styles.medal}>🥉</Text>
                <Text style={styles.podiumRank}>#{leaderboard[2].rank}</Text>
                <Text style={styles.podiumName}>{leaderboard[2].name}</Text>
                <Text style={styles.podiumScore}>
                  {leaderboard[2].score.toLocaleString()}
                </Text>
              </LinearGradient>
            </View>
          )}
        </View>

        {/* Rest of Leaderboard */}
        <View style={styles.list}>
          {leaderboard.slice(3).map((entry) => (
            <View key={entry.rank} style={styles.listItem}>
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>#{entry.rank}</Text>
              </View>

              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {entry.name.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{entry.name}</Text>
                <Text style={styles.gamesPlayed}>{entry.games} games</Text>
              </View>

              <View style={styles.scoreContainer}>
                <Text style={styles.score}>{entry.score.toLocaleString()}</Text>
                <Text style={styles.scoreLabel}>pts</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Rankings update in real-time
          </Text>
          <Text style={styles.footerSubtext}>
            Play games to climb the leaderboard! 🚀
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  podium: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 32,
    gap: 8,
  },
  podiumItem: {
    flex: 1,
  },
  podiumCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  firstPlace: {
    paddingVertical: 24,
  },
  secondPlace: {
    marginTop: 24,
  },
  thirdPlace: {
    marginTop: 24,
  },
  medal: {
    fontSize: 40,
    marginBottom: 8,
  },
  podiumRank: {
    fontSize: 20,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  podiumName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginTop: 4,
  },
  podiumScore: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    marginTop: 8,
  },
  list: {
    paddingHorizontal: 16,
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  rankBadge: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#6b7280',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  gamesPlayed: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  score: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerText: {
    color: '#6b7280',
    fontSize: 14,
  },
  footerSubtext: {
    color: '#4b5563',
    fontSize: 12,
    marginTop: 4,
  },
});
