import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

export default function PasswordScreen() {
  const [passwords, setPasswords] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [newService, setNewService] = useState('');
  const [overallScore, setOverallScore] = useState(0);

  // Mock password data
  useEffect(() => {
    const mockPasswords = [
      {
        id: 1,
        service: 'Gmail',
        password: 'password123',
        strength: 25,
        lastChanged: '2023-01-15',
        issues: ['Too common', 'No special characters', 'Too short'],
      },
      {
        id: 2,
        service: 'Facebook',
        password: 'MySecureP@ss2023!',
        strength: 90,
        lastChanged: '2023-09-20',
        issues: [],
      },
      {
        id: 3,
        service: 'Banking App',
        password: 'bank123',
        strength: 15,
        lastChanged: '2022-12-10',
        issues: ['Very weak', 'No uppercase', 'No special characters', 'Too short'],
      },
      {
        id: 4,
        service: 'Netflix',
        password: 'Netflix2023',
        strength: 60,
        lastChanged: '2023-08-05',
        issues: ['No special characters'],
      },
      {
        id: 5,
        service: 'Amazon',
        password: 'Amz@2023#Secure',
        strength: 95,
        lastChanged: '2023-09-15',
        issues: [],
      },
    ];
    setPasswords(mockPasswords);
    
    // Calculate overall score
    const avgScore = mockPasswords.reduce((sum, p) => sum + p.strength, 0) / mockPasswords.length;
    setOverallScore(Math.round(avgScore));
  }, []);

  const analyzePassword = (password) => {
    let score = 0;
    const issues = [];

    // Length check
    if (password.length >= 12) score += 25;
    else if (password.length >= 8) score += 15;
    else issues.push('Too short (minimum 8 characters)');

    // Uppercase check
    if (/[A-Z]/.test(password)) score += 15;
    else issues.push('No uppercase letters');

    // Lowercase check
    if (/[a-z]/.test(password)) score += 15;
    else issues.push('No lowercase letters');

    // Numbers check
    if (/\d/.test(password)) score += 15;
    else issues.push('No numbers');

    // Special characters check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 20;
    else issues.push('No special characters');

    // Common password check
    const commonPasswords = ['password', '123456', 'qwerty', 'abc123', 'password123'];
    if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
      score -= 20;
      issues.push('Contains common password patterns');
    }

    // Repetitive patterns
    if (/(.)\1{2,}/.test(password)) {
      score -= 10;
      issues.push('Contains repetitive characters');
    }

    return { score: Math.max(0, Math.min(100, score)), issues };
  };

  const getStrengthColor = (strength) => {
    if (strength >= 80) return '#4CAF50';
    if (strength >= 60) return '#FF9800';
    if (strength >= 40) return '#FF5722';
    return '#F44336';
  };

  const getStrengthLabel = (strength) => {
    if (strength >= 80) return 'Strong';
    if (strength >= 60) return 'Good';
    if (strength >= 40) return 'Fair';
    return 'Weak';
  };

  const addPassword = () => {
    if (!newService.trim() || !newPassword.trim()) {
      Alert.alert('Error', 'Please fill in both service name and password');
      return;
    }

    const analysis = analyzePassword(newPassword);
    const newPasswordEntry = {
      id: Date.now(),
      service: newService.trim(),
      password: newPassword,
      strength: analysis.score,
      lastChanged: new Date().toISOString().split('T')[0],
      issues: analysis.issues,
    };

    setPasswords([...passwords, newPasswordEntry]);
    setNewService('');
    setNewPassword('');
    setShowAddModal(false);

    // Recalculate overall score
    const newAvgScore = [...passwords, newPasswordEntry].reduce((sum, p) => sum + p.strength, 0) / (passwords.length + 1);
    setOverallScore(Math.round(newAvgScore));
  };

  const generateStrongPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < 16; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewPassword(password);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Stats */}
        <View style={styles.header}>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{passwords.length}</Text>
              <Text style={styles.statLabel}>Passwords</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: getStrengthColor(overallScore) }]}>
                {overallScore}%
              </Text>
              <Text style={styles.statLabel}>Overall Score</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#F44336' }]}>
                {passwords.filter(p => p.strength < 60).length}
              </Text>
              <Text style={styles.statLabel}>Weak</Text>
            </View>
          </View>
        </View>

        {/* Password List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Passwords</Text>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => setShowAddModal(true)}
            >
              <Ionicons name="add" size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {passwords.map((password) => (
            <View key={password.id} style={styles.passwordCard}>
              <View style={styles.passwordHeader}>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{password.service}</Text>
                  <Text style={styles.lastChanged}>
                    Last changed: {new Date(password.lastChanged).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.strengthContainer}>
                  <Text style={[styles.strengthScore, { color: getStrengthColor(password.strength) }]}>
                    {password.strength}%
                  </Text>
                  <Text style={[styles.strengthLabel, { color: getStrengthColor(password.strength) }]}>
                    {getStrengthLabel(password.strength)}
                  </Text>
                </View>
              </View>

              <Progress.Bar
                progress={password.strength / 100}
                width={null}
                height={8}
                color={getStrengthColor(password.strength)}
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
                style={styles.progressBar}
              />

              {password.issues.length > 0 && (
                <View style={styles.issuesContainer}>
                  <Text style={styles.issuesTitle}>Issues found:</Text>
                  {password.issues.map((issue, index) => (
                    <View key={index} style={styles.issueItem}>
                      <Ionicons name="warning" size={16} color="#FF9800" />
                      <Text style={styles.issueText}>{issue}</Text>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.passwordActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="create-outline" size={16} color="#2196F3" />
                  <Text style={styles.actionButtonText}>Update</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="eye-outline" size={16} color="#666" />
                  <Text style={styles.actionButtonText}>View</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Security Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipItem}>
              <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Use Strong Passwords</Text>
                <Text style={styles.tipDescription}>
                  Create passwords with at least 12 characters, including uppercase, lowercase, numbers, and symbols.
                </Text>
              </View>
            </View>
            
            <View style={styles.tipItem}>
              <Ionicons name="refresh" size={24} color="#2196F3" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Regular Updates</Text>
                <Text style={styles.tipDescription}>
                  Change your passwords regularly, especially for important accounts like banking and email.
                </Text>
              </View>
            </View>
            
            <View style={styles.tipItem}>
              <Ionicons name="copy-outline" size={24} color="#FF9800" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Avoid Reusing</Text>
                <Text style={styles.tipDescription}>
                  Never use the same password for multiple accounts. Each service should have a unique password.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add Password Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAddModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Password</Text>
            <TouchableOpacity onPress={addPassword}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Service Name</Text>
              <TextInput
                style={styles.textInput}
                value={newService}
                onChangeText={setNewService}
                placeholder="e.g., Gmail, Facebook, Netflix"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.passwordInputHeader}>
                <Text style={styles.inputLabel}>Password</Text>
                <TouchableOpacity 
                  style={styles.generateButton}
                  onPress={generateStrongPassword}
                >
                  <Ionicons name="refresh" size={16} color="#2196F3" />
                  <Text style={styles.generateButtonText}>Generate</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.textInput}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                secureTextEntry={false}
                multiline={false}
              />
            </View>

            {newPassword.length > 0 && (
              <View style={styles.passwordAnalysis}>
                <Text style={styles.analysisTitle}>Password Analysis</Text>
                {(() => {
                  const analysis = analyzePassword(newPassword);
                  return (
                    <View>
                      <View style={styles.analysisScore}>
                        <Text style={[styles.scoreText, { color: getStrengthColor(analysis.score) }]}>
                          {analysis.score}% - {getStrengthLabel(analysis.score)}
                        </Text>
                        <Progress.Bar
                          progress={analysis.score / 100}
                          width={null}
                          height={8}
                          color={getStrengthColor(analysis.score)}
                          unfilledColor="#E0E0E0"
                          borderWidth={0}
                          borderRadius={4}
                          style={styles.analysisProgressBar}
                        />
                      </View>
                      {analysis.issues.length > 0 && (
                        <View style={styles.analysisIssues}>
                          {analysis.issues.map((issue, index) => (
                            <Text key={index} style={styles.analysisIssue}>• {issue}</Text>
                          ))}
                        </View>
                      )}
                    </View>
                  );
                })()}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 14,
    color: '#b0b0b0',
    marginTop: 5,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#2196F3',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  passwordCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  passwordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  lastChanged: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  strengthContainer: {
    alignItems: 'flex-end',
  },
  strengthScore: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  strengthLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressBar: {
    marginBottom: 12,
  },
  issuesContainer: {
    marginBottom: 12,
  },
  issuesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  issueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  issueText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  passwordActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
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
    marginBottom: 16,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  saveButton: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  passwordInputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f8ff',
    borderRadius: 6,
  },
  generateButtonText: {
    fontSize: 14,
    color: '#2196F3',
    marginLeft: 4,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#ffffff',
  },
  passwordAnalysis: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginTop: 10,
  },
  analysisTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  analysisScore: {
    marginBottom: 12,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  analysisProgressBar: {
    marginBottom: 8,
  },
  analysisIssues: {
    marginTop: 8,
  },
  analysisIssue: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});
// Password strength analysis and security recommendations
