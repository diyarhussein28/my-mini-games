import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

// Import games (will be created separately)
// For now, placeholder
export default function GamePlayScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { gameId } = route.params as { gameId: string };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>
          {gameId === 'orbit-rush'
            ? 'Orbit Rush'
            : gameId === 'color-blitz'
            ? 'Color Blitz'
            : 'Reflex Racer'}
        </Text>
      </View>

      <View style={styles.gameContainer}>
        <Text style={styles.placeholderText}>
          🎮 Game Component Will Load Here
        </Text>
        <Text style={styles.instructionText}>
          The actual game components from the web version will be adapted for React Native
          using react-native-canvas or React Native Skia for rendering.
        </Text>
        <Text style={styles.instructionText}>
          Touch controls are already optimized for mobile!
        </Text>
      </View>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937',
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
  },
  gameContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  placeholderText: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 8,
  },
});
