
import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function HomeScreen() {
  console.log('HomeScreen rendered');

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: 'Today',
      time: '2:30 PM',
      type: 'Follow-up',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      date: 'Tomorrow',
      time: '10:00 AM',
      type: 'Consultation',
    },
  ];

  const quickActions = [
    {
      id: 1,
      title: 'Book Appointment',
      icon: 'calendar-outline',
      color: colors.primary,
      route: '/book-appointment',
    },
    {
      id: 2,
      title: 'Find Doctors',
      icon: 'people-outline',
      color: colors.secondary,
      route: '/doctors',
    },
    {
      id: 3,
      title: 'My Profile',
      icon: 'person-outline',
      color: colors.accent,
      route: '/profile',
    },
    {
      id: 4,
      title: 'Emergency',
      icon: 'medical-outline',
      color: colors.error,
      route: '/emergency',
    },
  ];

  const handleQuickAction = (route: string) => {
    console.log('Navigating to:', route);
    router.push(route);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={commonStyles.title}>Good Morning</Text>
            <Text style={commonStyles.textSecondary}>How are you feeling today?</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionCard, { backgroundColor: action.color + '15' }]}
                onPress={() => handleQuickAction(action.route)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                  <Icon name={action.icon as any} size={24} color={colors.background} />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Appointments */}
        <View style={commonStyles.section}>
          <View style={commonStyles.row}>
            <Text style={commonStyles.subtitle}>Upcoming Appointments</Text>
            <TouchableOpacity onPress={() => router.push('/appointments')}>
              <Text style={[commonStyles.textSecondary, { color: colors.primary }]}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {upcomingAppointments.map((appointment) => (
            <View key={appointment.id} style={commonStyles.card}>
              <View style={commonStyles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                    {appointment.doctor}
                  </Text>
                  <Text style={commonStyles.textSecondary}>{appointment.specialty}</Text>
                  <Text style={[commonStyles.textSecondary, { marginTop: 8 }]}>
                    {appointment.type}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[commonStyles.text, { fontWeight: '600', color: colors.primary }]}>
                    {appointment.date}
                  </Text>
                  <Text style={commonStyles.textSecondary}>{appointment.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Health Tips */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Health Tip of the Day</Text>
          <View style={[commonStyles.card, { backgroundColor: colors.lightGreen }]}>
            <View style={commonStyles.row}>
              <Icon name="leaf-outline" size={32} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                  Stay Hydrated
                </Text>
                <Text style={commonStyles.textSecondary}>
                  Drink at least 8 glasses of water daily to maintain optimal health and energy levels.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Emergency Contact */}
        <View style={[commonStyles.section, { marginBottom: 40 }]}>
          <TouchableOpacity 
            style={[commonStyles.card, { backgroundColor: colors.error + '10', borderColor: colors.error }]}
            onPress={() => router.push('/emergency')}
          >
            <View style={commonStyles.row}>
              <Icon name="call-outline" size={32} color={colors.error} />
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[commonStyles.text, { fontWeight: '600', color: colors.error }]}>
                  Emergency Hotline
                </Text>
                <Text style={commonStyles.textSecondary}>
                  24/7 emergency medical assistance
                </Text>
              </View>
              <Icon name="chevron-forward-outline" size={20} color={colors.error} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  notificationButton: {
    padding: 8,
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
});
