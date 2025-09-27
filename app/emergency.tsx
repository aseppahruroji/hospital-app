
import React from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function EmergencyScreen() {
  console.log('EmergencyScreen rendered');

  const emergencyContacts = [
    {
      id: 1,
      name: 'Emergency Services',
      number: '911',
      description: 'Police, Fire, Medical Emergency',
      color: colors.error,
      icon: 'call-outline',
    },
    {
      id: 2,
      name: 'Hospital Emergency',
      number: '+1 (555) 123-4567',
      description: 'City General Hospital ER',
      color: colors.primary,
      icon: 'medical-outline',
    },
    {
      id: 3,
      name: 'Poison Control',
      number: '+1 (800) 222-1222',
      description: '24/7 Poison Control Center',
      color: colors.warning,
      icon: 'warning-outline',
    },
    {
      id: 4,
      name: 'Mental Health Crisis',
      number: '+1 (988) 123-4567',
      description: '24/7 Crisis Support',
      color: colors.secondary,
      icon: 'heart-outline',
    },
  ];

  const nearbyHospitals = [
    {
      id: 1,
      name: 'City General Hospital',
      address: '123 Main St, City, State 12345',
      distance: '0.8 miles',
      phone: '+1 (555) 123-4567',
      hasER: true,
    },
    {
      id: 2,
      name: 'Metro Medical Center',
      address: '456 Oak Ave, City, State 12345',
      distance: '1.2 miles',
      phone: '+1 (555) 234-5678',
      hasER: true,
    },
    {
      id: 3,
      name: 'University Hospital',
      address: '789 University Blvd, City, State 12345',
      distance: '2.1 miles',
      phone: '+1 (555) 345-6789',
      hasER: false,
    },
  ];

  const handleCall = (number: string, name: string) => {
    Alert.alert(
      'Emergency Call',
      `Are you sure you want to call ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          style: 'destructive',
          onPress: () => {
            console.log('Calling:', number);
            Linking.openURL(`tel:${number}`);
          },
        },
      ]
    );
  };

  const handleDirections = (address: string) => {
    console.log('Getting directions to:', address);
    const encodedAddress = encodeURIComponent(address);
    Linking.openURL(`https://maps.google.com/?q=${encodedAddress}`);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>Emergency</Text>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Emergency Alert */}
        <View style={[commonStyles.card, { backgroundColor: colors.error + '10', borderColor: colors.error }]}>
          <View style={commonStyles.row}>
            <Icon name="warning-outline" size={32} color={colors.error} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[commonStyles.text, { fontWeight: '600', color: colors.error, marginBottom: 4 }]}>
                In Case of Emergency
              </Text>
              <Text style={commonStyles.textSecondary}>
                If this is a life-threatening emergency, call 911 immediately
              </Text>
            </View>
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Emergency Contacts</Text>
          {emergencyContacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={commonStyles.card}
              onPress={() => handleCall(contact.number, contact.name)}
            >
              <View style={commonStyles.row}>
                <View style={[styles.contactIcon, { backgroundColor: contact.color + '15' }]}>
                  <Icon name={contact.icon as any} size={24} color={contact.color} />
                </View>
                <View style={{ flex: 1, marginLeft: 16 }}>
                  <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                    {contact.name}
                  </Text>
                  <Text style={[commonStyles.textSecondary, { marginBottom: 4 }]}>
                    {contact.description}
                  </Text>
                  <Text style={[commonStyles.text, { fontWeight: '600', color: contact.color }]}>
                    {contact.number}
                  </Text>
                </View>
                <Icon name="call-outline" size={20} color={contact.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Hospitals */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Nearby Hospitals</Text>
          {nearbyHospitals.map((hospital) => (
            <View key={hospital.id} style={commonStyles.card}>
              <View style={commonStyles.row}>
                <View style={styles.hospitalIcon}>
                  <Icon name="medical-outline" size={24} color={colors.primary} />
                </View>
                <View style={{ flex: 1, marginLeft: 16 }}>
                  <View style={commonStyles.row}>
                    <Text style={[commonStyles.text, { fontWeight: '600', flex: 1 }]}>
                      {hospital.name}
                    </Text>
                    {hospital.hasER && (
                      <View style={styles.erBadge}>
                        <Text style={styles.erBadgeText}>ER</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[commonStyles.textSecondary, { marginBottom: 4 }]}>
                    {hospital.address}
                  </Text>
                  <Text style={[commonStyles.textSecondary, { fontSize: 12, color: colors.primary }]}>
                    {hospital.distance} away
                  </Text>
                </View>
              </View>
              
              <View style={styles.hospitalActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleCall(hospital.phone, hospital.name)}
                >
                  <Icon name="call-outline" size={20} color={colors.primary} />
                  <Text style={styles.actionButtonText}>Call</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleDirections(hospital.address)}
                >
                  <Icon name="navigate-outline" size={20} color={colors.primary} />
                  <Text style={styles.actionButtonText}>Directions</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Medical Information */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>My Medical Information</Text>
          <View style={commonStyles.card}>
            <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 12 }]}>
              Emergency Medical Info
            </Text>
            <View style={styles.medicalInfoRow}>
              <Text style={commonStyles.textSecondary}>Blood Type:</Text>
              <Text style={commonStyles.text}>O+</Text>
            </View>
            <View style={styles.medicalInfoRow}>
              <Text style={commonStyles.textSecondary}>Allergies:</Text>
              <Text style={commonStyles.text}>Penicillin, Peanuts</Text>
            </View>
            <View style={styles.medicalInfoRow}>
              <Text style={commonStyles.textSecondary}>Emergency Contact:</Text>
              <Text style={commonStyles.text}>Jane Doe - +1 (555) 987-6543</Text>
            </View>
            <TouchableOpacity
              style={styles.editInfoButton}
              onPress={() => router.push('/profile')}
            >
              <Text style={styles.editInfoButtonText}>Edit Information</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hospitalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  erBadge: {
    backgroundColor: colors.error,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  erBadgeText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  hospitalActions: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.grey,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  actionButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  medicalInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  editInfoButton: {
    backgroundColor: colors.backgroundAlt,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  editInfoButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
