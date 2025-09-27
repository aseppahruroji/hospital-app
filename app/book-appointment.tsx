
import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { commonStyles, colors, buttonStyles } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Icon from '../components/Icon';

export default function BookAppointmentScreen() {
  console.log('BookAppointmentScreen rendered');
  
  const { doctorId } = useLocalSearchParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const appointmentTypes = [
    { id: 'consultation', name: 'Consultation', duration: '30 min', price: '$150' },
    { id: 'followup', name: 'Follow-up', duration: '20 min', price: '$100' },
    { id: 'checkup', name: 'General Check-up', duration: '45 min', price: '$200' },
  ];

  const availableDates = [
    { date: '2024-01-15', day: 'Mon', dayNum: '15' },
    { date: '2024-01-16', day: 'Tue', dayNum: '16' },
    { date: '2024-01-17', day: 'Wed', dayNum: '17' },
    { date: '2024-01-18', day: 'Thu', dayNum: '18' },
    { date: '2024-01-19', day: 'Fri', dayNum: '19' },
  ];

  const availableTimes = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
  ];

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedTime || !selectedType) {
      Alert.alert('Missing Information', 'Please select date, time, and appointment type.');
      return;
    }

    console.log('Booking appointment:', { selectedDate, selectedTime, selectedType, doctorId });
    
    Alert.alert(
      'Appointment Booked!',
      'Your appointment has been successfully scheduled. You will receive a confirmation shortly.',
      [
        {
          text: 'OK',
          onPress: () => router.push('/appointments')
        }
      ]
    );
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>Book Appointment</Text>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Doctor Info */}
        <View style={commonStyles.card}>
          <View style={commonStyles.row}>
            <View style={styles.doctorAvatar}>
              <Icon name="person-outline" size={32} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                Dr. Sarah Johnson
              </Text>
              <Text style={commonStyles.textSecondary}>Cardiologist</Text>
              <Text style={[commonStyles.textSecondary, { fontSize: 12, marginTop: 4 }]}>
                City General Hospital
              </Text>
            </View>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color={colors.warning} />
              <Text style={[commonStyles.textSecondary, { marginLeft: 4 }]}>4.9</Text>
            </View>
          </View>
        </View>

        {/* Appointment Type */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Appointment Type</Text>
          {appointmentTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.optionCard,
                selectedType === type.id && styles.selectedOptionCard
              ]}
              onPress={() => setSelectedType(type.id)}
            >
              <View style={commonStyles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={[
                    commonStyles.text,
                    { fontWeight: '600', marginBottom: 4 },
                    selectedType === type.id && { color: colors.primary }
                  ]}>
                    {type.name}
                  </Text>
                  <Text style={commonStyles.textSecondary}>{type.duration}</Text>
                </View>
                <Text style={[
                  commonStyles.text,
                  { fontWeight: '600' },
                  selectedType === type.id && { color: colors.primary }
                ]}>
                  {type.price}
                </Text>
                {selectedType === type.id && (
                  <Icon name="checkmark-circle" size={24} color={colors.primary} style={{ marginLeft: 8 }} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selection */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.dateContainer}>
              {availableDates.map((dateItem) => (
                <TouchableOpacity
                  key={dateItem.date}
                  style={[
                    styles.dateCard,
                    selectedDate === dateItem.date && styles.selectedDateCard
                  ]}
                  onPress={() => setSelectedDate(dateItem.date)}
                >
                  <Text style={[
                    styles.dayText,
                    selectedDate === dateItem.date && styles.selectedDateText
                  ]}>
                    {dateItem.day}
                  </Text>
                  <Text style={[
                    styles.dayNumText,
                    selectedDate === dateItem.date && styles.selectedDateText
                  ]}>
                    {dateItem.dayNum}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Time Selection */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Select Time</Text>
          <View style={styles.timeGrid}>
            {availableTimes.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeCard,
                  selectedTime === time && styles.selectedTimeCard
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[
                  styles.timeText,
                  selectedTime === time && styles.selectedTimeText
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary */}
        {selectedDate && selectedTime && selectedType && (
          <View style={[commonStyles.card, { backgroundColor: colors.lightBlue }]}>
            <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 12 }]}>
              Appointment Summary
            </Text>
            <View style={styles.summaryRow}>
              <Text style={commonStyles.textSecondary}>Date:</Text>
              <Text style={commonStyles.text}>{selectedDate}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={commonStyles.textSecondary}>Time:</Text>
              <Text style={commonStyles.text}>{selectedTime}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={commonStyles.textSecondary}>Type:</Text>
              <Text style={commonStyles.text}>
                {appointmentTypes.find(t => t.id === selectedType)?.name}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={commonStyles.textSecondary}>Fee:</Text>
              <Text style={[commonStyles.text, { fontWeight: '600', color: colors.primary }]}>
                {appointmentTypes.find(t => t.id === selectedType)?.price}
              </Text>
            </View>
          </View>
        )}

        {/* Book Button */}
        <TouchableOpacity
          style={[buttonStyles.primary, { marginTop: 24, marginBottom: 40 }]}
          onPress={handleBookAppointment}
        >
          <Text style={{ color: colors.background, fontSize: 16, fontWeight: '600' }}>
            Book Appointment
          </Text>
        </TouchableOpacity>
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
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOptionCard: {
    backgroundColor: colors.lightGreen,
    borderColor: colors.primary,
  },
  dateContainer: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  dateCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 60,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedDateCard: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  dayNumText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  selectedDateText: {
    color: colors.background,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    width: '30%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedTimeCard: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
  selectedTimeText: {
    color: colors.background,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
});
