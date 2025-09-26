import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PermissionsScreen() {
  const [apps, setApps] = useState([]);
  const [filterRisk, setFilterRisk] = useState('all'); // all, high, medium, low
  const [isLoading, setIsLoading] = useState(true);

  // Mock app permissions data
  useEffect(() => {
    const mockApps = [
      {
        id: 1,
        name: 'Social Media App',
        icon: 'logo-instagram',
        permissions: [
          { name: 'Camera', granted: true, risk: 'medium', necessary: true },
          { name: 'Microphone', granted: true, risk: 'medium', necessary: true },
          { name: 'Location', granted: true, risk: 'high', necessary: false },
          { name: 'Contacts', granted: true, risk: 'high', necessary: false },
          { name: 'Storage', granted: true, risk: 'low', necessary: true },
          { name: 'Phone', granted: false, risk: 'high', necessary: false },
        ],
        riskLevel: 'high',
        lastUpdated: '2023-09-20',
      },
      {
        id: 2,
        name: 'Banking App',
        icon: 'card',
        permissions: [
          { name: 'Camera', granted: true, risk: 'low', necessary: true },
          { name: 'Location', granted: true, risk: 'medium', necessary: true },
          { name: 'Biometric', granted: true, risk: 'low', necessary: true },
          { name: 'Phone', granted: false, risk: 'medium', necessary: false },
        ],
        riskLevel: 'low',
        lastUpdated: '2023-09-15',
      },
      {
        id: 3,
        name: 'Flashlight App',
        icon: 'flashlight',
        permissions: [
          { name: 'Camera', granted: true, risk: 'low', necessary: true },
          { name: 'Location', granted: true, risk: 'high', necessary: false },
          { name: 'Contacts', granted: true, risk: 'high', necessary: false },
          { name: 'Storage', granted: true, risk: 'medium', necessary: false },
          { name: 'Phone', granted: true, risk: 'high', necessary: false },
          { name: 'SMS', granted: true, risk: 'high', necessary: false },
        ],
        riskLevel: 'high',
        lastUpdated: '2023-08-10',
      },
      {
        id: 4,
        name: 'Weather App',
        icon: 'partly-sunny',
        permissions: [
          { name: 'Location', granted: true, risk: 'medium', necessary: true },
          { name: 'Internet', granted: true, risk: 'low', necessary: true },
        ],
        riskLevel: 'low',
        lastUpdated: '2023-09-18',
      },
      {
        id: 5,
        name: 'Photo Editor',
        icon: 'image',
        permissions: [
          { name: 'Camera', granted: true, risk: 'low', necessary: true },
          { name: 'Storage', granted: true, risk: 'low', necessary: true },
          { name: 'Location', granted: true, risk: 'medium', necessary: false },
          { name: 'Contacts', granted: false, risk: 'high', necessary: false },
        ],
        riskLevel: 'medium',
        lastUpdated: '2023-09-12',
      },
    ];

    setTimeout(() => {
      setApps(mockApps);
      setIsLoading(false);
    }, 1500);
  }, []);

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high': return '#F44336';
      case 'medium': return '#FF9800';
      case 'low': return '#4CAF50';
      default: return '#666';
    }
  };

  const getRiskIcon = (risk) => {
    switch (risk) {
      case 'high': return 'alert-circle';
      case 'medium': return 'warning';
      case 'low': return 'checkmark-circle';
      default: return 'information-circle';
    }
  };

  const getPermissionIcon = (permission) => {
    switch (permission.toLowerCase()) {
      case 'camera': return 'camera';
      case 'microphone': return 'mic';
      case 'location': return 'location';
      case 'contacts': return 'people';
      case 'storage': return 'folder';
      case 'phone': return 'call';
      case 'sms': return 'chatbubble';
      case 'biometric': return 'finger-print';
      case 'internet': return 'globe';
      default: return 'shield';
    }
  };

  const togglePermission = (appId, permissionName) => {
    Alert.alert(
      'Permission Change',
      `This would typically open your device settings to modify the ${permissionName} permission for this app.`,
      [{ text: 'OK' }]
    );
  };

  const filteredApps = apps.filter(app => {
    if (filterRisk === 'all') return true;
    return app.riskLevel === filterRisk;
  });

  const getStatsData = () => {
    const total = apps.length;
    const high = apps.filter(app => app.riskLevel === 'high').length;
    const medium = apps.filter(app => app.riskLevel === 'medium').length;
    const low = apps.filter(app => app.riskLevel === 'low').length;
    
    return { total, high, medium, low };
  };

  const stats = getStatsData();

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="scan" size={60} color="#2196F3" />
          <Text style={styles.loadingText}>Scanning app permissions...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>App Permissions Overview</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total Apps</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#F44336' }]}>{stats.high}</Text>
              <Text style={styles.statLabel}>High Risk</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#FF9800' }]}>{stats.medium}</Text>
              <Text style={styles.statLabel}>Medium Risk</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#4CAF50' }]}>{stats.low}</Text>
              <Text style={styles.statLabel}>Low Risk</Text>
            </View>
          </View>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['all', 'high', 'medium', 'low'].map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  filterRisk === filter && styles.filterButtonActive,
                  filter !== 'all' && { borderColor: getRiskColor(filter) },
                  filterRisk === filter && filter !== 'all' && { backgroundColor: getRiskColor(filter) },
                ]}
                onPress={() => setFilterRisk(filter)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filterRisk === filter && styles.filterButtonTextActive,
                  ]}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  {filter !== 'all' && ` (${stats[filter]})`}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Apps List */}
        <View style={styles.appsContainer}>
          {filteredApps.map((app) => (
            <View key={app.id} style={styles.appCard}>
              <View style={styles.appHeader}>
                <View style={styles.appInfo}>
                  <View style={styles.appIconContainer}>
                    <Ionicons name={app.icon} size={24} color="#2196F3" />
                  </View>
                  <View style={styles.appDetails}>
                    <Text style={styles.appName}>{app.name}</Text>
                    <Text style={styles.appLastUpdated}>
                      Updated: {new Date(app.lastUpdated).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
                <View style={styles.riskBadge}>
                  <Ionicons 
                    name={getRiskIcon(app.riskLevel)} 
                    size={16} 
                    color={getRiskColor(app.riskLevel)} 
                  />
                  <Text style={[styles.riskText, { color: getRiskColor(app.riskLevel) }]}>
                    {app.riskLevel.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.permissionsContainer}>
                <Text style={styles.permissionsTitle}>Permissions:</Text>
                {app.permissions.map((permission, index) => (
                  <View key={index} style={styles.permissionItem}>
                    <View style={styles.permissionInfo}>
                      <Ionicons 
                        name={getPermissionIcon(permission.name)} 
                        size={20} 
                        color={getRiskColor(permission.risk)} 
                      />
                      <View style={styles.permissionDetails}>
                        <Text style={styles.permissionName}>{permission.name}</Text>
                        <View style={styles.permissionMeta}>
                          <Text style={[styles.permissionRisk, { color: getRiskColor(permission.risk) }]}>
                            {permission.risk} risk
                          </Text>
                          {!permission.necessary && (
                            <Text style={styles.permissionUnnecessary}>• Not necessary</Text>
                          )}
                        </View>
                      </View>
                    </View>
                    <View style={styles.permissionControls}>
                      <Switch
                        value={permission.granted}
                        onValueChange={() => togglePermission(app.id, permission.name)}
                        trackColor={{ false: '#E0E0E0', true: getRiskColor(permission.risk) + '40' }}
                        thumbColor={permission.granted ? getRiskColor(permission.risk) : '#f4f3f4'}
                      />
                    </View>
                  </View>
                ))}
              </View>

              {/* Risk Assessment */}
              <View style={styles.riskAssessment}>
                <Text style={styles.riskAssessmentTitle}>Risk Assessment:</Text>
                {app.riskLevel === 'high' && (
                  <Text style={styles.riskAssessmentText}>
                    This app has access to sensitive permissions that may not be necessary for its core functionality.
                  </Text>
                )}
                {app.riskLevel === 'medium' && (
                  <Text style={styles.riskAssessmentText}>
                    This app has some permissions that should be reviewed for necessity.
                  </Text>
                )}
                {app.riskLevel === 'low' && (
                  <Text style={styles.riskAssessmentText}>
                    This app's permissions appear appropriate for its functionality.
                  </Text>
                )}
              </View>

              <TouchableOpacity style={styles.reviewButton}>
                <Ionicons name="settings-outline" size={16} color="#2196F3" />
                <Text style={styles.reviewButtonText}>Review in Settings</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Security Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>Permission Security Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipItem}>
              <Ionicons name="shield-checkmark" size={20} color="#4CAF50" />
              <Text style={styles.tipText}>
                Only grant permissions that are necessary for the app's core functionality
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="eye" size={20} color="#2196F3" />
              <Text style={styles.tipText}>
                Regularly review and audit app permissions, especially after updates
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="warning" size={20} color="#FF9800" />
              <Text style={styles.tipText}>
                Be cautious of apps requesting sensitive permissions like contacts, location, or camera
              </Text>
            </View>
          </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 20,
  },
  header: {
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    marginTop: 4,
  },
  filterContainer: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2196F3',
    marginRight: 10,
    backgroundColor: '#ffffff',
  },
  filterButtonActive: {
    backgroundColor: '#2196F3',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#ffffff',
  },
  appsContainer: {
    paddingHorizontal: 20,
  },
  appCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  appIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  appLastUpdated: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  riskBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
  },
  riskText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  permissionsContainer: {
    marginBottom: 16,
  },
  permissionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  permissionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  permissionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  permissionDetails: {
    marginLeft: 12,
    flex: 1,
  },
  permissionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  permissionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  permissionRisk: {
    fontSize: 12,
    fontWeight: '500',
  },
  permissionUnnecessary: {
    fontSize: 12,
    color: '#FF9800',
    marginLeft: 4,
  },
  permissionControls: {
    marginLeft: 12,
  },
  riskAssessment: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  riskAssessmentTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  riskAssessmentText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  reviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  reviewButtonText: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
    marginLeft: 6,
  },
  tipsSection: {
    padding: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  tipsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
});
// App permissions review and privacy analysis
