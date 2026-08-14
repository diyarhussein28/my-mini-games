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
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const { userData } = useAuth();
  const navigation = useNavigation();

  const featuredGames = [
    {
      id: 'orbit-rush',
      name: 'Orbit Rush',
      icon: '🌀',
      category: 'Action',
      colors: ['#3b82f6', '#8b5cf6'],
    },
    {
      id: 'color-blitz',
      name: 'Color Blitz',
      icon: '🎨',
      category: 'Puzzle',
      colors: ['#ef4444', '#f59e0b'],
    },
    {
      id: 'reflex-racer',
      name: 'Reflex Racer',
      icon: '⚡',
      category: 'Reaction',
      colors: ['#10b981', '#3b82f6'],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Hero Section */}
        <LinearGradient
          colors={['#1e3a8a', '#000000']}
          style={styles.hero}
        >
          <Text style={styles.heroTitle}>MINI GAMES{'\n'}ARENA</Text>
          <Text style={styles.heroSubtitle}>
            Welcome back, {userData?.displayName}! 🎮
          </Text>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <LinearGradient
              colors={['#1e40af', '#1e3a8a']}
              style={styles.statGradient}
            >
              <Icon name="game-controller" size={32} color="#60a5fa" />
              <Text style={styles.statNumber}>{userData?.totalGamesPlayed || 0}</Text>
              <Text style={styles.statLabel}>Games Played</Text>
            </LinearGradient>
          </View>

          <View style={styles.statCard}>
            <LinearGradient
              colors={['#7c2d12', '#78350f']}
              style={styles.statGradient}
            >
              <Icon name="trophy" size={32} color="#fbbf24" />
              <Text style={styles.statNumber}>
                {(userData?.totalScore || 0).toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Total Score</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Featured Games */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="star" size={24} color="#fbbf24" />
            <Text style={styles.sectionTitle}>Featured Games</Text>
          </View>

          {featuredGames.map((game) => (
            <TouchableOpacity
              key={game.id}
              onPress={() => navigation.navigate('GamePlay', { gameId: game.id })}
            >
              <LinearGradient
                colors={game.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gameCard}
              >
                <Text style={styles.gameIcon}>{game.icon}</Text>
                <View style={styles.gameInfo}>
                  <Text style={styles.gameName}>{game.name}</Text>
                  <Text style={styles.gameCategory}>{game.category}</Text>
                </View>
                <Icon name="chevron-forward" size={24} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Games')}
          >
            <Icon name="grid" size={24} color="#3b82f6" />
            <Text style={styles.actionText}>Browse All Games</Text>
            <Icon name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Leaderboard')}
          >
            <Icon name="trophy" size={24} color="#fbbf24" />
            <Text style={styles.actionText}>View Leaderboard</Text>
            <Icon name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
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
  hero: {
    padding: 32,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#9ca3af',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
  },
  gameIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
  },
  gameCategory: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
