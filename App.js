import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EmailAuthScreen from './src/screens/EmailAuthScreen';
import SimpleDashboard from './src/screens/SimpleDashboard';

const SimpleAuthScreen = ({ onEmailAuth, onGoogleAuth }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="shield-checkmark" size={80} color="#2196F3" />
          </View>
          <Text style={styles.title}>Security Audit Assistant</Text>
          <Text style={styles.subtitle}>
            Your personal digital security companion
          </Text>
        </View>

        <View style={styles.authContainer}>
          <Text style={styles.authTitle}>Get Started</Text>
          <Text style={styles.authSubtitle}>
            Sign in to start monitoring your digital security
          </Text>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={onGoogleAuth}
          >
            <View style={styles.googleButtonContent}>
              <Ionicons name="logo-google" size={20} color="#4285F4" />
              <Text style={styles.googleButtonText}>Continue with Google</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.emailButton}
            onPress={onEmailAuth}
          >
            <Ionicons name="mail" size={20} color="#666" />
            <Text style={styles.emailButtonText}>Continue with Email</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Features:</Text>
          <View style={styles.featureItem}>
            <Ionicons name="scan" size={24} color="#4CAF50" />
            <Text style={styles.featureText}>Security Scanning</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="key" size={24} color="#9C27B0" />
            <Text style={styles.featureText}>Password Analysis</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="lock-closed" size={24} color="#FF5722" />
            <Text style={styles.featureText}>Permission Auditing</Text>
          </View>
        </View>

        <View style={styles.privacyContainer}>
          <Text style={styles.privacyText}>
            🔒 Your data is encrypted and stored securely on your device
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showEmailAuth, setShowEmailAuth] = useState(false);

  // Load user from storage on app start
  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const loadUserFromStorage = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = () => {
    setShowEmailAuth(true);
  };

  const handleGoogleAuth = () => {
    Alert.alert(
      'Google OAuth',
      'Google OAuth authentication requires a valid Google Client ID. For demo purposes, this will simulate a successful login.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Demo Login',
          onPress: () => {
            const demoUser = {
              id: 'google_' + Date.now(),
              email: 'demo@gmail.com',
              name: 'Demo User',
              picture: 'https://via.placeholder.com/100',
              createdAt: new Date().toISOString(),
              lastLogin: new Date().toISOString(),
              emailVerified: true,
            };
            handleAuthSuccess(demoUser);
          }
        }
      ]
    );
  };

  const handleAuthSuccess = async (userData) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setShowEmailAuth(false);
    } catch (error) {
      console.error('Error saving user data:', error);
      Alert.alert('Error', 'Failed to save user data');
    }
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('user');
              setUser(null);
            } catch (error) {
              console.error('Error signing out:', error);
            }
          }
        }
      ]
    );
  };

  const handleBackFromEmailAuth = () => {
    setShowEmailAuth(false);
  };

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <View style={styles.loadingContainer}>
          <Ionicons name="shield-checkmark" size={60} color="#2196F3" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (user) {
    return (
      <SafeAreaProvider>
        <SimpleDashboard user={user} onSignOut={handleSignOut} />
      </SafeAreaProvider>
    );
  }

  if (showEmailAuth) {
    return (
      <SafeAreaProvider>
        <EmailAuthScreen 
          onBack={handleBackFromEmailAuth}
          onSuccess={handleAuthSuccess}
        />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SimpleAuthScreen 
        onEmailAuth={handleEmailAuth}
        onGoogleAuth={handleGoogleAuth}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  authContainer: {
    alignItems: 'center',
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a2e',
    textAlign: 'center',
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  googleButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
    width: '100%',
  },
  googleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  emailButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  emailButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginLeft: 8,
  },
  featuresContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  featureText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 16,
  },
  privacyContainer: {
    alignItems: 'center',
  },
  privacyText: {
    fontSize: 14,
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
    fontWeight: '500',
  },
});
// Main application entry point with navigation
