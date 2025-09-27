
import React from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles, colors, buttonStyles } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Icon from '../components/Icon';

export default function DoctorProfileScreen() {
  console.log('DoctorProfileScreen rendered');
  
  const { id } = useLocalSearchParams();

  // Mock doctor data - in a real app, this would be fetched based on the ID
  const doctor = {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 127,
    experience: '15 years',
    hospital: 'City General Hospital',
    education: 'Harvard Medical School',
    languages: ['English', 'Spanish'],
    about: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology and has published numerous research papers in leading medical journals.',
    available: true,
    consultationFee: '$150',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
  };

  const availableSlots = [
    { date: 'Today', slots: ['2:30 PM', '4:00 PM'] },
    { date: 'Tomorrow', slots: ['9:00 AM', '10:30 AM', '2:00 PM'] },
    { date: 'Jan 17', slots: ['11:00 AM', '3:30 PM'] },
  ];

  const handleBookAppointment = () => {
    console.log('Booking appointment with doctor:', doctor.id);
    router.push(`/book-appointment?doctorId=${doctor.id}`);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>Doctor Profile</Text>
        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="heart-outline" size={24} color={colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Doctor Header */}
        <View style={commonStyles.card}>
          <View style={commonStyles.row}>
            <View style={styles.doctorAvatar}>
              <Icon name="person-outline" size={48} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[commonStyles.text, { fontWeight: '700', fontSize: 20, marginBottom: 4 }]}>
                {doctor.name}
              </Text>
              <Text style={[commonStyles.textSecondary, { marginBottom: 8 }]}>
                {doctor.specialty}
              </Text>
              <View style={commonStyles.row}>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={16} color={colors.warning} />
                  <Text style={[commonStyles.text, { marginLeft: 4, fontWeight: '600' }]}>
                    {doctor.rating}
                  </Text>
                  <Text style={[commonStyles.textSecondary, { marginLeft: 4 }]}>
                    ({doctor.reviews} reviews)
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.availabilityBadge}>
              <View style={[
                styles.availabilityDot,
                { backgroundColor: doctor.available ? colors.success : colors.error }
              ]} />
              <Text style={[
                commonStyles.textSecondary,
                { fontSize: 12, color: doctor.available ? colors.success : colors.error }
              ]}>
                {doctor.available ? 'Available' : 'Busy'}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Info */}
        <View style={commonStyles.section}>
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Icon name="school-outline" size={24} color={colors.primary} />
              <Text style={[commonStyles.textSecondary, { fontSize: 12, marginTop: 8 }]}>
                Experience
              </Text>
              <Text style={[commonStyles.text, { fontWeight: '600', fontSize: 16 }]}>
                {doctor.experience}
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Icon name="medical-outline" size={24} color={colors.secondary} />
              <Text style={[commonStyles.textSecondary, { fontSize: 12, marginTop: 8 }]}>
                Patients
              </Text>
              <Text style={[commonStyles.text, { fontWeight: '600', fontSize: 16 }]}>
                500+
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Icon name="cash-outline" size={24} color={colors.accent} />
              <Text style={[commonStyles.textSecondary, { fontSize: 12, marginTop: 8 }]}>
                Consultation
              </Text>
              <Text style={[commonStyles.text, { fontWeight: '600', fontSize: 16 }]}>
                {doctor.consultationFee}
              </Text>
            </View>
          </View>
        </View>

        {/* About */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>About</Text>
          <View style={commonStyles.card}>
            <Text style={[commonStyles.text, { lineHeight: 24 }]}>
              {doctor.about}
            </Text>
            <View style={styles.detailsGrid}>
              <View style={styles.detailRow}>
                <Text style={commonStyles.textSecondary}>Hospital:</Text>
                <Text style={commonStyles.text}>{doctor.hospital}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={commonStyles.textSecondary}>Education:</Text>
                <Text style={commonStyles.text}>{doctor.education}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={commonStyles.textSecondary}>Languages:</Text>
                <Text style={commonStyles.text}>{doctor.languages.join(', ')}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Available Slots */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>Available Slots</Text>
          {availableSlots.map((daySlots, index) => (
            <View key={index} style={commonStyles.card}>
              <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 12 }]}>
                {daySlots.date}
              </Text>
              <View style={styles.slotsContainer}>
                {daySlots.slots.map((slot, slotIndex) => (
                  <TouchableOpacity
                    key={slotIndex}
                    style={styles.slotButton}
                    onPress={handleBookAppointment}
                  >
                    <Text style={styles.slotButtonText}>{slot}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Book Appointment Button */}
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
  favoriteButton: {
    padding: 8,
  },
  doctorAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  detailsGrid: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.grey,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  slotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  slotButton: {
    backgroundColor: colors.lightGreen,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  slotButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
