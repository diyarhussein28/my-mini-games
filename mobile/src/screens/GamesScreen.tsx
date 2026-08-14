import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

export default function GamesScreen() {
  const navigation = useNavigation();

  const games = [
    {
      id: 'orbit-rush',
      name: 'Orbit Rush',
      description: 'One tap to switch gravity. Survive the void!',
      icon: '🌀',
      category: 'Action',
      difficulty: 'Medium',
      colors: ['#3b82f6', '#8b5cf6'],
    },
    {
      id: 'color-blitz',
      name: 'Color Blitz',
      description: 'Match colors before time runs out!',
      icon: '🎨',
      category: 'Puzzle',
      difficulty: 'Easy',
      colors: ['#ef4444', '#f59e0b'],
    },
    {
      id: 'reflex-racer',
      name: 'Reflex Racer',
      description: 'Perfect timing is everything!',
      icon: '⚡',
      category: 'Reaction',
      difficulty: 'Hard',
      colors: ['#10b981', '#3b82f6'],
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return '#10b981';
      case 'Medium':
        return '#f59e0b';
      case 'Hard':
        return '#ef4444';
      default:
        return '#8b5cf6';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Icon name="game-controller" size={32} color="#3b82f6" />
          <Text style={styles.title}>Games Library</Text>
        </View>

        <Text style={styles.subtitle}>
          Choose your challenge and dominate the leaderboard
        </Text>

        <View style={styles.gamesContainer}>
          {games.map((game) => (
            <TouchableOpacity
              key={game.id}
              onPress={() => navigation.navigate('GamePlay', { gameId: game.id })}
            >
              <View style={styles.gameCard}>
                <LinearGradient
                  colors={game.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gameGradient}
                >
                  <Text style={styles.gameIcon}>{game.icon}</Text>
                </LinearGradient>

                <View style={styles.gameContent}>
                  <View style={styles.gameTags}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryText}>{game.category}</Text>
                    </View>
                    <View
                      style={[
                        styles.difficultyTag,
                        { backgroundColor: getDifficultyColor(game.difficulty) + '33' },
                      ]}
                    >
                      <Text style={[styles.difficultyText, { color: getDifficultyColor(game.difficulty) }]}>
                        {game.difficulty}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.gameName}>{game.name}</Text>
                  <Text style={styles.gameDescription}>{game.description}</Text>

                  <View style={styles.playButton}>
                    <Text style={styles.playButtonText}>PLAY NOW</Text>
                    <Icon name="arrow-forward" size={20} color="#3b82f6" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            More games coming soon! 🎮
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
  scrollView: {
    flex: 1,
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
    fontSize: 16,
    color: '#9ca3af',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  gamesContainer: {
    padding: 16,
    gap: 16,
  },
  gameCard: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#374151',
  },
  gameGradient: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameIcon: {
    fontSize: 64,
  },
  gameContent: {
    padding: 16,
  },
  gameTags: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  categoryTag: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  difficultyTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '700',
  },
  gameName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 8,
  },
  gameDescription: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 16,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3b82f6',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerText: {
    color: '#6b7280',
    fontSize: 14,
  },
});
