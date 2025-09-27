
import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function AppointmentsScreen() {
  console.log('AppointmentsScreen rendered');
  
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: '2024-01-15',
      time: '2:30 PM',
      type: 'Follow-up',
      status: 'confirmed',
      hospital: 'City General Hospital',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      date: '2024-01-16',
      time: '10:00 AM',
      type: 'Consultation',
      status: 'confirmed',
      hospital: 'Metro Medical Center',
    },
  ];

  const pastAppointments = [
    {
      id: 3,
      doctor: 'Dr. Emily Rodriguez',
      specialty: 'Neurology',
      date: '2024-01-10',
      time: '3:00 PM',
      type: 'Check-up',
      status: 'completed',
      hospital: 'University Hospital',
    },
    {
      id: 4,
      doctor: 'Dr. James Wilson',
      specialty: 'Pediatrics',
      date: '2024-01-05',
      time: '11:30 AM',
      type: 'Consultation',
      status: 'completed',
      hospital: 'Children\'s Medical Center',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return colors.success;
      case 'pending':
        return colors.warning;
      case 'completed':
        return colors.textSecondary;
      case 'cancelled':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle-outline';
      case 'pending':
        return 'time-outline';
      case 'completed':
        return 'checkmark-done-outline';
      case 'cancelled':
        return 'close-circle-outline';
      default:
        return 'help-circle-outline';
    }
  };

  const handleAppointmentPress = (appointmentId: number) => {
    console.log('Appointment selected:', appointmentId);
    router.push(`/appointment-details?id=${appointmentId}`);
  };

  const currentAppointments = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>My Appointments</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/book-appointment')}
        >
          <Icon name="add-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={commonStyles.content}>
        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'past' && styles.activeTab]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
              Past
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {/* Appointments List */}
          <View style={commonStyles.section}>
            {currentAppointments.length === 0 ? (
              <View style={styles.emptyState}>
                <Icon name="calendar-outline" size={64} color={colors.textSecondary} />
                <Text style={[commonStyles.text, { textAlign: 'center', marginTop: 16 }]}>
                  No {activeTab} appointments
                </Text>
                <Text style={[commonStyles.textSecondary, { textAlign: 'center', marginTop: 8 }]}>
                  {activeTab === 'upcoming' 
                    ? 'Book your first appointment to get started'
                    : 'Your completed appointments will appear here'
                  }
                </Text>
                {activeTab === 'upcoming' && (
                  <TouchableOpacity
                    style={[styles.bookButton, { marginTop: 24 }]}
                    onPress={() => router.push('/book-appointment')}
                  >
                    <Text style={styles.bookButtonText}>Book Appointment</Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              currentAppointments.map((appointment) => (
                <TouchableOpacity
                  key={appointment.id}
                  style={commonStyles.card}
                  onPress={() => handleAppointmentPress(appointment.id)}
                >
                  <View style={commonStyles.row}>
                    <View style={styles.appointmentIcon}>
                      <Icon name="medical-outline" size={24} color={colors.primary} />
                    </View>
                    
                    <View style={{ flex: 1, marginLeft: 16 }}>
                      <View style={commonStyles.row}>
                        <Text style={[commonStyles.text, { fontWeight: '600', flex: 1 }]}>
                          {appointment.doctor}
                        </Text>
                        <View style={styles.statusBadge}>
                          <Icon 
                            name={getStatusIcon(appointment.status) as any} 
                            size={16} 
                            color={getStatusColor(appointment.status)} 
                          />
                          <Text style={[
                            commonStyles.textSecondary,
                            { fontSize: 12, marginLeft: 4, color: getStatusColor(appointment.status) }
                          ]}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </Text>
                        </View>
                      </View>
                      
                      <Text style={[commonStyles.textSecondary, { marginBottom: 4 }]}>
                        {appointment.specialty}
                      </Text>
                      
                      <Text style={[commonStyles.textSecondary, { fontSize: 12, marginBottom: 8 }]}>
                        {appointment.hospital}
                      </Text>
                      
                      <View style={commonStyles.row}>
                        <View style={styles.dateTimeContainer}>
                          <Icon name="calendar-outline" size={16} color={colors.textSecondary} />
                          <Text style={[commonStyles.textSecondary, { marginLeft: 4, fontSize: 14 }]}>
                            {appointment.date}
                          </Text>
                        </View>
                        
                        <View style={styles.dateTimeContainer}>
                          <Icon name="time-outline" size={16} color={colors.textSecondary} />
                          <Text style={[commonStyles.textSecondary, { marginLeft: 4, fontSize: 14 }]}>
                            {appointment.time}
                          </Text>
                        </View>
                        
                        <View style={styles.typeContainer}>
                          <Text style={[commonStyles.textSecondary, { fontSize: 12 }]}>
                            {appointment.type}
                          </Text>
                        </View>
                      </View>
                    </View>
                    
                    <Icon name="chevron-forward-outline" size={20} color={colors.textSecondary} />
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  addButton: {
    padding: 8,
    backgroundColor: colors.lightGreen,
    borderRadius: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: colors.background,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.text,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  bookButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  bookButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
  appointmentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  typeContainer: {
    backgroundColor: colors.backgroundAlt,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
});
