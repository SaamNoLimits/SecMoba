import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

const { width } = Dimensions.get('window');

export default function SecurityScoreCard({ score, isLoading, scoreColor, scoreLabel }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={24} color={scoreColor} />
        <Text style={styles.title}>Security Score</Text>
      </View>
      
      <View style={styles.scoreContainer}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Progress.Circle
              size={120}
              indeterminate={true}
              color="#2196F3"
              borderWidth={3}
            />
            <Text style={styles.loadingText}>Calculating...</Text>
          </View>
        ) : (
          <View style={styles.scoreDisplay}>
            <Progress.Circle
              size={120}
              progress={score / 100}
              color={scoreColor}
              unfilledColor="#E0E0E0"
              borderWidth={0}
              thickness={8}
              showsText={true}
              textStyle={[styles.scoreText, { color: scoreColor }]}
              formatText={() => score.toString()}
            />
            <Text style={[styles.scoreLabel, { color: scoreColor }]}>{scoreLabel}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {isLoading 
            ? 'Analyzing your security posture...' 
            : `Your digital security is ${scoreLabel.toLowerCase()}`
          }
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  scoreDisplay: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});
