
import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { commonStyles, colors, buttonStyles } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function ProfileScreen() {
  console.log('ProfileScreen rendered');
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Asep Pahru Roji',
    email: 'aseppahruroji6@gmail.com',
    phone: '+6288801121047',
    dateOfBirth: '2002-12-19',
    bloodType: 'O+',
    allergies: '-',
    emergencyContact: 'Asep Pahru Roji - +6288801121047',
  });

  const handleSave = () => {
    console.log('Saving profile data:', profileData);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data if needed
  };

  const profileSections = [
    {
      title: 'Personal Information',
      items: [
        { key: 'name', label: 'Full Name', value: profileData.name, icon: 'person-outline' },
        { key: 'email', label: 'Email', value: profileData.email, icon: 'mail-outline' },
        { key: 'phone', label: 'Phone', value: profileData.phone, icon: 'call-outline' },
        { key: 'dateOfBirth', label: 'Date of Birth', value: profileData.dateOfBirth, icon: 'calendar-outline' },
      ]
    },
    {
      title: 'Medical Information',
      items: [
        { key: 'bloodType', label: 'Blood Type', value: profileData.bloodType, icon: 'water-outline' },
        { key: 'allergies', label: 'Allergies', value: profileData.allergies, icon: 'warning-outline' },
        { key: 'emergencyContact', label: 'Emergency Contact', value: profileData.emergencyContact, icon: 'people-outline' },
      ]
    }
  ];

  const quickActions = [
    {
      title: 'My Appointments',
      icon: 'calendar-outline',
      color: colors.primary,
      route: '/appointments',
    },
    {
      title: 'Medical Records',
      icon: 'document-text-outline',
      color: colors.secondary,
      route: '/medical-records',
    },
    {
      title: 'Insurance Info',
      icon: 'shield-outline',
      color: colors.accent,
      route: '/insurance',
    },
    {
      title: 'Settings',
      icon: 'settings-outline',
      color: colors.textSecondary,
      route: '/settings',
    },
  ];

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>My Profile</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Icon name={isEditing ? "close-outline" : "create-outline"} size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Icon name="person-outline" size={48} color={colors.primary} />
          </View>
          <Text style={[commonStyles.title, { textAlign: 'center', marginTop: 16 }]}>
            {profileData.name}
          </Text>
          <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
            Patient ID: #12345
          </Text>
        </View>

        {/* Profile Sections */}
        {profileSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={commonStyles.section}>
            <Text style={commonStyles.subtitle}>{section.title}</Text>
            <View style={commonStyles.card}>
              {section.items.map((item, itemIndex) => (
                <View key={item.key} style={[
                  styles.profileItem,
                  itemIndex < section.items.length - 1 && styles.profileItemBorder
                ]}>
                  <View style={styles.profileItemLeft}>
                    <Icon name={item.icon as any} size={20} color={colors.textSecondary} />
                    <Text style={[commonStyles.textSecondary, { marginLeft: 12 }]}>
                      {item.label}
                    </Text>
                  </View>
                  {isEditing ? (
                    <TextInput
                      style={styles.editInput}
                      value={item.value}
                      onChangeText={(text) => setProfileData(prev => ({ ...prev, [item.key]: text }))}
                      placeholder={item.label}
                    />
                  ) : (
                    <Text style={[commonStyles.text, { flex: 1, textAlign: 'right' }]}>
                      {item.value}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <View style={styles.editActions}>
            <TouchableOpacity
              style={[buttonStyles.outline, { flex: 1, marginRight: 8 }]}
              onPress={handleCancel}
            >
              <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '600' }}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[buttonStyles.primary, { flex: 1, marginLeft: 8 }]}
              onPress={handleSave}
            >
              <Text style={{ color: colors.background, fontSize: 16, fontWeight: '600' }}>
                Save Changes
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Actions */}
        {!isEditing && (
          <View style={commonStyles.section}>
            <Text style={commonStyles.subtitle}>Quick Actions</Text>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={commonStyles.card}
                onPress={() => router.push(action.route)}
              >
                <View style={commonStyles.row}>
                  <View style={[styles.actionIcon, { backgroundColor: action.color + '15' }]}>
                    <Icon name={action.icon as any} size={24} color={action.color} />
                  </View>
                  <Text style={[commonStyles.text, { flex: 1, marginLeft: 16 }]}>
                    {action.title}
                  </Text>
                  <Icon name="chevron-forward-outline" size={20} color={colors.textSecondary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  editButton: {
    padding: 8,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  profileItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  editInput: {
    flex: 1,
    textAlign: 'right',
    fontSize: 16,
    color: colors.text,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
    paddingVertical: 4,
  },
  editActions: {
    flexDirection: 'row',
    marginTop: 24,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
