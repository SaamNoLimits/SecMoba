import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

interface SettingItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightComponent?: React.ReactNode;
  showChevron?: boolean;
}

const SettingsScreen: React.FC = () => {
  const { user, signOut, updateUser } = useAuth();
  
  const [settings, setSettings] = useState({
    notifications: user?.preferences.notifications ?? true,
    autoScan: user?.preferences.autoScan ?? false,
    biometricAuth: user?.preferences.biometricAuth ?? true,
    dataSharing: user?.preferences.dataSharing ?? false,
    darkMode: user?.preferences.darkMode ?? false,
    scanFrequency: user?.preferences.scanFrequency ?? 'weekly',
  });

  const toggleSetting = async (key: keyof typeof settings) => {
    const newValue = !settings[key];
    setSettings(prev => ({
      ...prev,
      [key]: newValue
    }));

    // Update user preferences
    if (user) {
      await updateUser({
        preferences: {
          ...user.preferences,
          [key]: newValue,
        }
      });
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out? Your data will remain secure on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: signOut
        }
      ]
    );
  };

  const showInfo = (title: string, message: string) => {
    Alert.alert(title, message, [{ text: 'OK' }]);
  };

  const exportData = () => {
    Alert.alert(
      'Export Security Data',
      'This would export your security audit data to a secure file.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log('Exporting data...') }
      ]
    );
  };

  const clearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your security audit data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: () => console.log('Clearing data...')
        }
      ]
    );
  };

  const SettingItem: React.FC<SettingItemProps> = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent, 
    showChevron = false 
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={!onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={20} color="#2196F3" />
        </View>
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightComponent}
        {showChevron && <Ionicons name="chevron-forward" size={20} color="#ccc" />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <View style={styles.profileCard}>
            <View style={styles.profileImageContainer}>
              {user?.picture ? (
                <Image source={{ uri: user.picture }} style={styles.profileImage} />
              ) : (
                <View style={styles.profileIcon}>
                  <Ionicons name="person" size={40} color="#2196F3" />
                </View>
              )}
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user?.name || 'Security User'}</Text>
              <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
              <Text style={styles.profileMember}>
                Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
              </Text>
              {user?.securityScore !== undefined && (
                <Text style={styles.profileScore}>
                  Security Score: {user.securityScore}/100
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Security Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="finger-print"
              title="Biometric Authentication"
              subtitle="Use fingerprint or face ID to secure the app"
              rightComponent={
                <Switch
                  value={settings.biometricAuth}
                  onValueChange={() => toggleSetting('biometricAuth')}
                  trackColor={{ false: '#E0E0E0', true: '#2196F340' }}
                  thumbColor={settings.biometricAuth ? '#2196F3' : '#f4f3f4'}
                />
              }
            />
            
            <SettingItem
              icon="scan"
              title="Auto Scan"
              subtitle="Automatically run security scans daily"
              rightComponent={
                <Switch
                  value={settings.autoScan}
                  onValueChange={() => toggleSetting('autoScan')}
                  trackColor={{ false: '#E0E0E0', true: '#2196F340' }}
                  thumbColor={settings.autoScan ? '#2196F3' : '#f4f3f4'}
                />
              }
            />

            <SettingItem
              icon="time"
              title="Scan Frequency"
              subtitle={`Currently set to ${settings.scanFrequency}`}
              onPress={() => showInfo('Scan Frequency', 'Choose how often to run automatic security scans')}
              showChevron
            />

            <SettingItem
              icon="shield-checkmark"
              title="Security Level"
              subtitle="High - Maximum protection enabled"
              onPress={() => showInfo('Security Level', 'Adjust the security scanning sensitivity')}
              showChevron
            />
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="notifications"
              title="Push Notifications"
              subtitle="Get alerts about security issues"
              rightComponent={
                <Switch
                  value={settings.notifications}
                  onValueChange={() => toggleSetting('notifications')}
                  trackColor={{ false: '#E0E0E0', true: '#2196F340' }}
                  thumbColor={settings.notifications ? '#2196F3' : '#f4f3f4'}
                />
              }
            />

            <SettingItem
              icon="warning"
              title="Security Alerts"
              subtitle="Immediate alerts for critical security issues"
              onPress={() => showInfo('Security Alerts', 'Configure when to receive security alerts')}
              showChevron
            />

            <SettingItem
              icon="mail"
              title="Email Reports"
              subtitle="Weekly security summary via email"
              onPress={() => showInfo('Email Reports', 'Configure email reporting preferences')}
              showChevron
            />
          </View>
        </View>

        {/* Privacy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="share"
              title="Data Sharing"
              subtitle="Share anonymous data to improve security"
              rightComponent={
                <Switch
                  value={settings.dataSharing}
                  onValueChange={() => toggleSetting('dataSharing')}
                  trackColor={{ false: '#E0E0E0', true: '#2196F340' }}
                  thumbColor={settings.dataSharing ? '#2196F3' : '#f4f3f4'}
                />
              }
            />

            <SettingItem
              icon="eye-off"
              title="Privacy Policy"
              subtitle="View our privacy policy"
              onPress={() => showInfo('Privacy Policy', 'Our privacy policy ensures your data is protected and never shared without consent.')}
              showChevron
            />

            <SettingItem
              icon="document-text"
              title="Terms of Service"
              subtitle="View terms and conditions"
              onPress={() => showInfo('Terms of Service', 'Review the terms and conditions for using this app.')}
              showChevron
            />
          </View>
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="moon"
              title="Dark Mode"
              subtitle="Use dark theme"
              rightComponent={
                <Switch
                  value={settings.darkMode}
                  onValueChange={() => toggleSetting('darkMode')}
                  trackColor={{ false: '#E0E0E0', true: '#2196F340' }}
                  thumbColor={settings.darkMode ? '#2196F3' : '#f4f3f4'}
                />
              }
            />

            <SettingItem
              icon="language"
              title="Language"
              subtitle="English (US)"
              onPress={() => showInfo('Language', 'Select your preferred language')}
              showChevron
            />

            <SettingItem
              icon="download"
              title="Export Data"
              subtitle="Export your security audit data"
              onPress={exportData}
              showChevron
            />
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="person-circle"
              title="Account Settings"
              subtitle="Manage your account preferences"
              onPress={() => showInfo('Account Settings', 'Manage your account settings and preferences.')}
              showChevron
            />

            <SettingItem
              icon="sync"
              title="Sync Data"
              subtitle="Sync your data across devices"
              onPress={() => showInfo('Sync Data', 'Your data is automatically synced when you sign in on other devices.')}
              showChevron
            />

            <SettingItem
              icon="log-out"
              title="Sign Out"
              subtitle="Sign out of your account"
              onPress={handleSignOut}
              showChevron
            />
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="help-circle"
              title="Help & FAQ"
              subtitle="Get help and find answers"
              onPress={() => showInfo('Help & FAQ', 'Access our comprehensive help documentation and frequently asked questions.')}
              showChevron
            />

            <SettingItem
              icon="mail"
              title="Contact Support"
              subtitle="Get in touch with our team"
              onPress={() => showInfo('Contact Support', 'Email: support@securityaudit.com\nPhone: +1-800-SECURITY')}
              showChevron
            />

            <SettingItem
              icon="star"
              title="Rate App"
              subtitle="Rate us on the app store"
              onPress={() => showInfo('Rate App', 'Thank you for using our app! Please rate us on the app store.')}
              showChevron
            />

            <SettingItem
              icon="information-circle"
              title="About"
              subtitle="Version 1.0.0"
              onPress={() => showInfo('About', 'Personal Security Audit Assistant v1.0.0\n\nBuilt with React Native Expo\nDeveloped for comprehensive digital security auditing.')}
              showChevron
            />
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: '#F44336' }]}>Danger Zone</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              icon="trash"
              title="Clear All Data"
              subtitle="Permanently delete all audit data"
              onPress={clearData}
              showChevron
            />
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Personal Security Audit Assistant
          </Text>
          <Text style={styles.footerVersion}>
            Version 1.0.0 • Built with ❤️ for your security
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginHorizontal: 20,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileImageContainer: {
    marginRight: 15,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  profileMember: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  profileScore: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
  settingsCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  footerVersion: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default SettingsScreen;
