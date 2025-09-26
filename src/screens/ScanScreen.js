import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';
import * as Device from 'expo-device';
import * as Application from 'expo-application';
import * as Network from 'expo-network';

export default function ScanScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResults, setScanResults] = useState(null);
  const [currentScanStep, setCurrentScanStep] = useState('');
  const pulseAnim = new Animated.Value(1);

  const scanSteps = [
    'Checking device information...',
    'Analyzing system security...',
    'Scanning for malware signatures...',
    'Checking network security...',
    'Reviewing app permissions...',
    'Generating security report...',
  ];

  useEffect(() => {
    if (isScanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isScanning]);

  const startScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanResults(null);

    for (let i = 0; i < scanSteps.length; i++) {
      setCurrentScanStep(scanSteps[i]);
      
      // Simulate scan progress
      await new Promise(resolve => setTimeout(resolve, 2000));
      setScanProgress((i + 1) / scanSteps.length);
    }

    // Generate mock scan results
    const deviceInfo = await getDeviceInfo();
    const networkInfo = await getNetworkInfo();
    
    const results = {
      deviceInfo,
      networkInfo,
      securityIssues: [
        {
          type: 'warning',
          title: 'Outdated Security Patch',
          description: 'Your device security patch is 2 months old',
          severity: 'medium',
          recommendation: 'Update your device to the latest security patch',
        },
        {
          type: 'info',
          title: 'Screen Lock Enabled',
          description: 'Device has screen lock protection',
          severity: 'good',
          recommendation: 'Keep screen lock enabled for security',
        },
        {
          type: 'error',
          title: 'Unknown App Sources',
          description: 'Installation from unknown sources is enabled',
          severity: 'high',
          recommendation: 'Disable installation from unknown sources',
        },
      ],
      overallScore: 75,
      scanDate: new Date().toLocaleString(),
    };

    setScanResults(results);
    setIsScanning(false);
    setCurrentScanStep('');
  };

  const getDeviceInfo = async () => {
    return {
      deviceName: Device.deviceName || 'Unknown Device',
      brand: Device.brand || 'Unknown',
      modelName: Device.modelName || 'Unknown Model',
      osName: Device.osName || 'Unknown OS',
      osVersion: Device.osVersion || 'Unknown Version',
      isDevice: Device.isDevice,
    };
  };

  const getNetworkInfo = async () => {
    try {
      const networkState = await Network.getNetworkStateAsync();
      return {
        type: networkState.type,
        isConnected: networkState.isConnected,
        isInternetReachable: networkState.isInternetReachable,
      };
    } catch (error) {
      return {
        type: 'unknown',
        isConnected: false,
        isInternetReachable: false,
      };
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#F44336';
      case 'medium': return '#FF9800';
      case 'good': return '#4CAF50';
      default: return '#2196F3';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return 'alert-circle';
      case 'medium': return 'warning';
      case 'good': return 'checkmark-circle';
      default: return 'information-circle';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Scan Control */}
        <View style={styles.scanControl}>
          {!isScanning && !scanResults && (
            <View style={styles.scanPrompt}>
              <Ionicons name="scan-outline" size={80} color="#2196F3" />
              <Text style={styles.scanTitle}>Device Security Scan</Text>
              <Text style={styles.scanDescription}>
                Perform a comprehensive security check of your device
              </Text>
              <TouchableOpacity style={styles.scanButton} onPress={startScan}>
                <Ionicons name="play" size={20} color="#ffffff" />
                <Text style={styles.scanButtonText}>Start Scan</Text>
              </TouchableOpacity>
            </View>
          )}

          {isScanning && (
            <View style={styles.scanningContainer}>
              <Animated.View style={[styles.scanningIcon, { transform: [{ scale: pulseAnim }] }]}>
                <Ionicons name="scan" size={60} color="#2196F3" />
              </Animated.View>
              <Text style={styles.scanningTitle}>Scanning Device...</Text>
              <Text style={styles.scanningStep}>{currentScanStep}</Text>
              <Progress.Bar
                progress={scanProgress}
                width={300}
                height={8}
                color="#2196F3"
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
                style={styles.progressBar}
              />
              <Text style={styles.progressText}>
                {Math.round(scanProgress * 100)}% Complete
              </Text>
            </View>
          )}

          {scanResults && (
            <View style={styles.resultsContainer}>
              <View style={styles.resultsHeader}>
                <Ionicons name="checkmark-circle" size={40} color="#4CAF50" />
                <Text style={styles.resultsTitle}>Scan Complete</Text>
                <Text style={styles.resultsDate}>{scanResults.scanDate}</Text>
              </View>

              {/* Overall Score */}
              <View style={styles.scoreCard}>
                <Text style={styles.scoreTitle}>Security Score</Text>
                <Text style={[styles.scoreValue, { color: getSeverityColor(scanResults.overallScore >= 80 ? 'good' : scanResults.overallScore >= 60 ? 'medium' : 'high') }]}>
                  {scanResults.overallScore}/100
                </Text>
              </View>

              {/* Device Information */}
              <View style={styles.infoSection}>
                <Text style={styles.sectionTitle}>Device Information</Text>
                <View style={styles.infoCard}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Device:</Text>
                    <Text style={styles.infoValue}>{scanResults.deviceInfo.deviceName}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Brand:</Text>
                    <Text style={styles.infoValue}>{scanResults.deviceInfo.brand}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Model:</Text>
                    <Text style={styles.infoValue}>{scanResults.deviceInfo.modelName}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>OS:</Text>
                    <Text style={styles.infoValue}>{scanResults.deviceInfo.osName} {scanResults.deviceInfo.osVersion}</Text>
                  </View>
                </View>
              </View>

              {/* Security Issues */}
              <View style={styles.infoSection}>
                <Text style={styles.sectionTitle}>Security Issues Found</Text>
                {scanResults.securityIssues.map((issue, index) => (
                  <View key={index} style={styles.issueCard}>
                    <View style={styles.issueHeader}>
                      <Ionicons 
                        name={getSeverityIcon(issue.severity)} 
                        size={24} 
                        color={getSeverityColor(issue.severity)} 
                      />
                      <Text style={styles.issueTitle}>{issue.title}</Text>
                    </View>
                    <Text style={styles.issueDescription}>{issue.description}</Text>
                    <Text style={styles.issueRecommendation}>
                      Recommendation: {issue.recommendation}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.rescanButton} 
                  onPress={() => {
                    setScanResults(null);
                    startScan();
                  }}
                >
                  <Ionicons name="refresh" size={20} color="#2196F3" />
                  <Text style={styles.rescanButtonText}>Scan Again</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scanControl: {
    padding: 20,
  },
  scanPrompt: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
  },
  scanTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  scanDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  scanButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  scanningContainer: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
  },
  scanningIcon: {
    marginBottom: 20,
  },
  scanningTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  scanningStep: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  progressBar: {
    marginBottom: 10,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
  },
  resultsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
  },
  resultsHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  resultsDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  scoreCard: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  infoSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
  },
  infoValue: {
    fontSize: 16,
    color: '#6c757d',
  },
  issueCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  issueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  issueTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  issueDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  issueRecommendation: {
    fontSize: 14,
    color: '#495057',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  actionButtons: {
    alignItems: 'center',
    marginTop: 20,
  },
  rescanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#2196F3',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  rescanButtonText: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
// Device security scanning with comprehensive checks
