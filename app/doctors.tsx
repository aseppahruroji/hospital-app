
import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function DoctorsScreen() {
  console.log('DoctorsScreen rendered');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = ['All', 'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Orthopedics'];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      rating: 4.9,
      experience: '15 years',
      hospital: 'City General Hospital',
      available: true,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Dermatology',
      rating: 4.8,
      experience: '12 years',
      hospital: 'Metro Medical Center',
      available: true,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Neurology',
      rating: 4.9,
      experience: '18 years',
      hospital: 'University Hospital',
      available: false,
      image: 'https://images.unsplash.com/photo-1594824475317-8e6b7b3b6e6b?w=400&h=400&fit=crop&crop=face',
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Pediatrics',
      rating: 4.7,
      experience: '10 years',
      hospital: 'Children\'s Medical Center',
      available: true,
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    },
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleDoctorPress = (doctorId: number) => {
    console.log('Doctor selected:', doctorId);
    router.push(`/doctor-profile?id=${doctorId}`);
  };

  const handleBookAppointment = (doctorId: number) => {
    console.log('Booking appointment with doctor:', doctorId);
    router.push(`/book-appointment?doctorId=${doctorId}`);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity style={commonStyles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>Find Doctors</Text>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search-outline" size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search doctors or specialties..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        {/* Specialty Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.specialtyContainer}
        >
          {specialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={[
                styles.specialtyChip,
                selectedSpecialty === specialty && styles.specialtyChipActive
              ]}
              onPress={() => setSelectedSpecialty(specialty)}
            >
              <Text style={[
                styles.specialtyText,
                selectedSpecialty === specialty && styles.specialtyTextActive
              ]}>
                {specialty}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Doctors List */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>
            {filteredDoctors.length} Doctor{filteredDoctors.length !== 1 ? 's' : ''} Available
          </Text>
          
          {filteredDoctors.map((doctor) => (
            <TouchableOpacity
              key={doctor.id}
              style={commonStyles.card}
              onPress={() => handleDoctorPress(doctor.id)}
            >
              <View style={commonStyles.row}>
                <View style={styles.doctorAvatar}>
                  <Icon name="person-outline" size={32} color={colors.primary} />
                </View>
                
                <View style={{ flex: 1, marginLeft: 16 }}>
                  <View style={commonStyles.row}>
                    <Text style={[commonStyles.text, { fontWeight: '600', flex: 1 }]}>
                      {doctor.name}
                    </Text>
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
                  
                  <Text style={[commonStyles.textSecondary, { marginBottom: 4 }]}>
                    {doctor.specialty}
                  </Text>
                  
                  <Text style={[commonStyles.textSecondary, { fontSize: 12, marginBottom: 8 }]}>
                    {doctor.experience} • {doctor.hospital}
                  </Text>
                  
                  <View style={commonStyles.row}>
                    <View style={styles.ratingContainer}>
                      <Icon name="star" size={16} color={colors.warning} />
                      <Text style={[commonStyles.textSecondary, { marginLeft: 4, fontSize: 14 }]}>
                        {doctor.rating}
                      </Text>
                    </View>
                    
                    <TouchableOpacity
                      style={styles.bookButton}
                      onPress={() => handleBookAppointment(doctor.id)}
                    >
                      <Text style={styles.bookButtonText}>Book</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.text,
  },
  specialtyContainer: {
    marginBottom: 24,
  },
  specialtyChip: {
    backgroundColor: colors.backgroundAlt,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  specialtyChipActive: {
    backgroundColor: colors.primary,
  },
  specialtyText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  specialtyTextActive: {
    color: colors.background,
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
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
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  bookButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '600',
  },
});
