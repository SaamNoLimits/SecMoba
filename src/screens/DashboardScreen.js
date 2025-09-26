import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';
import SecurityScoreCard from '../components/SecurityScoreCard';
import QuickActionCard from '../components/QuickActionCard';
import RecentAuditCard from '../components/RecentAuditCard';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const [securityScore, setSecurityScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [auditData, setAuditData] = useState({
    passwordStrength: 65,
    deviceSecurity: 80,
    appPermissions: 45,
    networkSecurity: 90,
    lastScanDate: new Date().toLocaleDateString(),
  });

  useEffect(() => {
    // Simulate loading and calculating security score
    const timer = setTimeout(() => {
      const avgScore = Math.round(
        (auditData.passwordStrength + 
         auditData.deviceSecurity + 
         auditData.appPermissions + 
         auditData.networkSecurity) / 4
      );
      setSecurityScore(avgScore);
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [auditData]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#F44336';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const quickActions = [
    {
      title: 'Quick Scan',
      icon: 'scan',
      color: '#2196F3',
      onPress: () => navigation.navigate('Scan'),
    },
    {
      title: 'Password Check',
      icon: 'key',
      color: '#9C27B0',
      onPress: () => navigation.navigate('Passwords'),
    },
    {
      title: 'App Permissions',
      icon: 'lock-closed',
      color: '#FF5722',
      onPress: () => navigation.navigate('Permissions'),
    },
    {
      title: 'Full Audit',
      icon: 'shield-checkmark',
      color: '#4CAF50',
      onPress: () => Alert.alert('Full Audit', 'Starting comprehensive security audit...'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text style={styles.subtitleText}>Your security overview</Text>
        </View>

        {/* Security Score Card */}
        <SecurityScoreCard
          score={securityScore}
          isLoading={isLoading}
          scoreColor={getScoreColor(securityScore)}
          scoreLabel={getScoreLabel(securityScore)}
        />

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <QuickActionCard
                key={index}
                title={action.title}
                icon={action.icon}
                color={action.color}
                onPress={action.onPress}
              />
            ))}
          </View>
        </View>

        {/* Security Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Breakdown</Text>
          <View style={styles.metricsContainer}>
            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Ionicons name="key-outline" size={20} color="#9C27B0" />
                <Text style={styles.metricLabel}>Password Strength</Text>
              </View>
              <Progress.Bar
                progress={auditData.passwordStrength / 100}
                width={width - 80}
                height={8}
                color="#9C27B0"
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
              />
              <Text style={styles.metricValue}>{auditData.passwordStrength}%</Text>
            </View>

            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Ionicons name="phone-portrait-outline" size={20} color="#2196F3" />
                <Text style={styles.metricLabel}>Device Security</Text>
              </View>
              <Progress.Bar
                progress={auditData.deviceSecurity / 100}
                width={width - 80}
                height={8}
                color="#2196F3"
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
              />
              <Text style={styles.metricValue}>{auditData.deviceSecurity}%</Text>
            </View>

            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Ionicons name="lock-closed-outline" size={20} color="#FF5722" />
                <Text style={styles.metricLabel}>App Permissions</Text>
              </View>
              <Progress.Bar
                progress={auditData.appPermissions / 100}
                width={width - 80}
                height={8}
                color="#FF5722"
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
              />
              <Text style={styles.metricValue}>{auditData.appPermissions}%</Text>
            </View>

            <View style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <Ionicons name="wifi-outline" size={20} color="#4CAF50" />
                <Text style={styles.metricLabel}>Network Security</Text>
              </View>
              <Progress.Bar
                progress={auditData.networkSecurity / 100}
                width={width - 80}
                height={8}
                color="#4CAF50"
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
              />
              <Text style={styles.metricValue}>{auditData.networkSecurity}%</Text>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <RecentAuditCard lastScanDate={auditData.lastScanDate} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#1a1a2e',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  subtitleText: {
    fontSize: 16,
    color: '#b0b0b0',
  },
  section: {
    marginBottom: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  metricItem: {
    marginBottom: 20,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'right',
    marginTop: 5,
  },
});
// Security dashboard with real-time monitoring
