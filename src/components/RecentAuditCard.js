import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RecentAuditCard({ lastScanDate }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="time-outline" size={20} color="#666" />
        <Text style={styles.title}>Recent Activity</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.activityItem}>
          <View style={styles.activityIcon}>
            <Ionicons name="scan" size={16} color="#2196F3" />
          </View>
          <View style={styles.activityDetails}>
            <Text style={styles.activityTitle}>Device Security Scan</Text>
            <Text style={styles.activityDate}>Last scan: {lastScanDate}</Text>
          </View>
          <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
        </View>
        
        <View style={styles.activityItem}>
          <View style={styles.activityIcon}>
            <Ionicons name="key" size={16} color="#9C27B0" />
          </View>
          <View style={styles.activityDetails}>
            <Text style={styles.activityTitle}>Password Audit</Text>
            <Text style={styles.activityDate}>3 weak passwords found</Text>
          </View>
          <Ionicons name="warning" size={20} color="#FF9800" />
        </View>
        
        <View style={styles.activityItem}>
          <View style={styles.activityIcon}>
            <Ionicons name="lock-closed" size={16} color="#FF5722" />
          </View>
          <View style={styles.activityDetails}>
            <Text style={styles.activityTitle}>Permission Review</Text>
            <Text style={styles.activityDate}>5 apps need attention</Text>
          </View>
          <Ionicons name="alert-circle" size={20} color="#F44336" />
        </View>
      </View>
      
      <TouchableOpacity style={styles.viewAllButton}>
        <Text style={styles.viewAllText}>View Full Report</Text>
        <Ionicons name="chevron-forward" size={16} color="#2196F3" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 20,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  content: {
    marginBottom: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityDetails: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 14,
    color: '#666',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  viewAllText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
    marginRight: 5,
  },
});
