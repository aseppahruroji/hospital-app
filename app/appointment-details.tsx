
import React from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { commonStyles, colors, buttonStyles } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Icon from '../components/Icon';

export default function AppointmentDetailsScreen() {
  console.log('AppointmentDetailsScreen rendered');
  
  const { id } = useLocalSearchParams();

  // Mock appointment data - in a real app, this would be fetched based on the ID
  const appointment = {
    id: 1,
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    date: '2024-01-15',
    time: '2:30 PM',
    type: 'Follow-up',
    status: 'confirmed',
    hospital: 'City General Hospital',
    address: '123 Main St, City, State 12345',
    phone: '+1 (555) 123-4567',
    duration: '30 minutes',
    fee: '$150',
    notes: 'Follow-up appointment for blood pressure monitoring and medication adjustment.',
    instructions: 'Please bring your current medications and recent blood pressure readings.',
  };

  const handleCancelAppointment = () => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            console.log('Appointment cancelled:', appointment.id);
            Alert.alert('Cancelled', 'Your appointment has been cancelled.');
            router.back();
          },
        },
      ]
    );
  };

  const handleReschedule = () => {
    console.log('Rescheduling appointment:', appointment.id);
    router.push(`/book-appointment?doctorId=1&reschedule=${appointment.id}`);
  };

  const handleCallHospital = () => {
    console.log('Calling hospital:', appointment.phone);
    // In a real app, this would open the phone dialer
    Alert.alert('Calling', `Calling ${appointment.hospital}...`);
  };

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

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>Appointment Details</Text>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={[commonStyles.card, { backgroundColor: getStatusColor(appointment.status) + '10' }]}>
          <View style={commonStyles.row}>
            <Icon 
              name={getStatusIcon(appointment.status) as any} 
              size={32} 
              color={getStatusColor(appointment.status)} 
            />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                Appointment {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
              </Text>
              <Text style={commonStyles.textSecondary}>
                Your appointment is scheduled and confirmed
              </Text>
            </View>
          </View>
        </View>

        {/* Doctor Information */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Doctor Information</Text>
          <View style={commonStyles.card}>
            <View style={commonStyles.row}>
              <View style={styles.doctorAvatar}>
                <Icon name="person-outline" size={32} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                  {appointment.doctor}
                </Text>
                <Text style={[commonStyles.textSecondary, { marginBottom: 8 }]}>
                  {appointment.specialty}
                </Text>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={16} color={colors.warning} />
                  <Text style={[commonStyles.textSecondary, { marginLeft: 4 }]}>4.9</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.messageButton}
                onPress={() => console.log('Message doctor')}
              >
                <Icon name="chatbubble-outline" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Appointment Details */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Appointment Details</Text>
          <View style={commonStyles.card}>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="calendar-outline" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={commonStyles.textSecondary}>Date & Time</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>
                  {appointment.date} at {appointment.time}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="time-outline" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={commonStyles.textSecondary}>Duration</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>
                  {appointment.duration}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="medical-outline" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={commonStyles.textSecondary}>Appointment Type</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>
                  {appointment.type}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="cash-outline" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={commonStyles.textSecondary}>Consultation Fee</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>
                  {appointment.fee}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Hospital Information */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Hospital Information</Text>
          <View style={commonStyles.card}>
            <View style={commonStyles.row}>
              <View style={styles.hospitalIcon}>
                <Icon name="business-outline" size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                  {appointment.hospital}
                </Text>
                <Text style={[commonStyles.textSecondary, { marginBottom: 8 }]}>
                  {appointment.address}
                </Text>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={handleCallHospital}
                >
                  <Icon name="call-outline" size={16} color={colors.primary} />
                  <Text style={[commonStyles.text, { marginLeft: 4, color: colors.primary }]}>
                    {appointment.phone}
                  </Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={styles.directionsButton}
                onPress={() => console.log('Get directions')}
              >
                <Icon name="navigate-outline" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Notes & Instructions */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Notes & Instructions</Text>
          <View style={commonStyles.card}>
            <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 8 }]}>
              Appointment Notes
            </Text>
            <Text style={[commonStyles.text, { marginBottom: 16, lineHeight: 24 }]}>
              {appointment.notes}
            </Text>
            
            <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 8 }]}>
              Instructions
            </Text>
            <Text style={[commonStyles.text, { lineHeight: 24 }]}>
              {appointment.instructions}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[buttonStyles.outline, { flex: 1, marginRight: 8 }]}
            onPress={handleReschedule}
          >
            <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '600' }}>
              Reschedule
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[buttonStyles.primary, { flex: 1, marginLeft: 8, backgroundColor: colors.error }]}
            onPress={handleCancelAppointment}
          >
            <Text style={{ color: colors.background, fontSize: 16, fontWeight: '600' }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButton: {
    padding: 8,
    backgroundColor: colors.lightGreen,
    borderRadius: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  hospitalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  directionsButton: {
    padding: 8,
    backgroundColor: colors.lightGreen,
    borderRadius: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 24,
  },
});
