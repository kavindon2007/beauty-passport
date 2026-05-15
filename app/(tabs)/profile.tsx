// NO react-native-reanimated — use Animated from 'react-native' only
import React from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Colors } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { getActiveUserId, setActiveUserId } from '../../lib/supabase';
import { DEMO_CUSTOMERS } from '../../constants/demoData';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const currentUserId = getActiveUserId();
  const currentUser = DEMO_CUSTOMERS.find(c => c.id === currentUserId);

  const switchUser = (id: string) => {
    setActiveUserId(id);
    Alert.alert("Success", "Switched to " + DEMO_CUSTOMERS.find(c => c.id === id)?.full_name, [
      { text: "OK", onPress: () => router.replace('/(tabs)/home') }
    ]);
  };

  const menuItems = [
    { icon: 'card-outline', label: 'Payment Methods' },
    { icon: 'time-outline', label: 'Appointment History' },
    { icon: 'heart-outline', label: 'Favorite Services' },
    { icon: 'settings-outline', label: 'Settings' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.avatarBorder}>
            <View style={styles.avatarInner}>
              <Ionicons name="person" size={40} color="#D4AF37" />
            </View>
          </View>
          <Text style={styles.nameText}>{currentUser?.full_name || 'Guest'}</Text>
          <Text style={styles.idText}>ID: NB-{currentUser?.nbId || '0000'}</Text>
        </View>

        <Text style={styles.sectionTitle}>Demo: Switch Profile</Text>
        <View style={styles.demoCard}>
          {DEMO_CUSTOMERS.map((customer) => (
            <TouchableOpacity 
              key={customer.id}
              onPress={() => switchUser(customer.id)}
              style={[
                styles.demoRow,
                currentUserId === customer.id && styles.demoRowActive
              ]}
            >
              <View style={styles.demoRowLeft}>
                <View style={[styles.demoDot, currentUserId === customer.id && styles.demoDotActive]} />
                <Text style={[styles.demoName, currentUserId === customer.id && styles.demoNameActive]}>
                  {customer.full_name}
                </Text>
              </View>
              {currentUserId === customer.id && <Ionicons name="checkmark-circle" size={20} color="#D4AF37" />}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.menuRow, index !== menuItems.length - 1 && styles.menuRowBorder]}
            >
              <View style={styles.menuRowLeft}>
                <Ionicons name={item.icon as any} size={22} color="#D4AF37" />
                <Text style={styles.menuText}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A8B5A2" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.logoutBtnText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    backgroundColor: '#0D2818',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: 'transparent',
  },
  avatarBorder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: '#D4AF37',
    padding: 4,
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1B4332',
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  idText: {
    color: '#A8B5A2',
    marginTop: 4,
  },
  sectionTitle: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 16,
  },
  demoCard: {
    backgroundColor: '#1B4332',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    padding: 8,
    marginBottom: 32,
  },
  demoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  demoRowActive: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  demoRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  demoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 12,
  },
  demoDotActive: {
    backgroundColor: '#D4AF37',
  },
  demoName: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  demoNameActive: {
    color: '#D4AF37',
  },
  menuCard: {
    backgroundColor: '#1B4332',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
    marginBottom: 32,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'transparent',
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  menuText: {
    color: '#FFFFFF',
    marginLeft: 16,
    fontWeight: '500',
  },
  logoutBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  logoutBtnText: {
    color: '#ef4444',
    fontWeight: 'bold',
  }
});
