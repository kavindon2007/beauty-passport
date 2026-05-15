// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  SafeAreaView, 
  TouchableOpacity, 
  TextInput,
  Dimensions,
  Animated,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

const { width } = Dimensions.get('window');

// DEMO DATA (FIX 2)
const DEMO_JOURNEY = [
  { month: 'AUG', service: 'Initial Scan', done: true },
  { month: 'SEP', service: 'Balance Skin', done: true },
  { month: 'OCT', service: 'Reduce Hair Loss', done: false, current: true },
  { month: 'NOV', service: 'Hair Strengthening', done: false },
  { month: 'DEC', service: 'Glow Treatment', done: false },
  { month: 'JAN', service: 'Final Session', done: false },
];

const DEMO_APPOINTMENT = {
  title: 'Hydration Focus Session',
  date: 'Nov 15th',
  time: '7:30 AM',
  stylist: 'Priya - Senior Technician'
};

const DEMO_PROGRESS = {
  skinData: [40, 55, 60, 70, 75],
  hairData: [50, 58, 65, 70, 80],
  months: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  goalPercent: 45
};

export default function JourneyScreen() {
  const [viewType, setViewType] = useState<'customer' | 'stylist'>('customer');
  
  // Stylist View dummy state
  const [searchPhone, setSearchPhone] = useState('');
  const [serviceNotes, setServiceNotes] = useState({
    service: '', products: '', notes: ''
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* View Toggle (FIX 1: Explicit backgrounds everywhere) */}
      <View style={styles.toggleContainer}>
        <View style={styles.toggleWrapper}>
          <TouchableOpacity 
            onPress={() => setViewType('customer')}
            style={[styles.toggleButton, viewType === 'customer' && styles.toggleActive]}
          >
            <Text style={[styles.toggleText, viewType === 'customer' && styles.toggleTextActive]}>
              Customer View
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setViewType('stylist')}
            style={[styles.toggleButton, viewType === 'stylist' && styles.toggleActive]}
          >
            <Text style={[styles.toggleText, viewType === 'stylist' && styles.toggleTextActive]}>
              Stylist View
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {viewType === 'customer' ? (
          <View style={styles.customerContainer}>
            
            {/* SECTION 1: 6 MONTH ROADMAP TIMELINE (FIX 4) */}
            <Text style={styles.sectionTitle}>6 Month Roadmap</Text>
            <View style={styles.timelineWrapper}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.timelineContent}>
                {DEMO_JOURNEY.map((item, index) => (
                  <View key={index} style={styles.timelineNodeContainer}>
                    <Text style={styles.timelineServiceText}>{item.service}</Text>
                    
                    <View style={styles.nodeRow}>
                      <View style={[
                        styles.nodeCircle, 
                        item.done && styles.nodeDone,
                        item.current && styles.nodeCurrent,
                        !item.done && !item.current && styles.nodeFuture
                      ]}>
                        {item.done && <Ionicons name="checkmark" size={14} color="#0D2818" />}
                        {item.current && <View style={styles.nodeCurrentInner} />}
                      </View>
                      
                      {index < DEMO_JOURNEY.length - 1 && (
                        <View style={[
                          styles.nodeLine,
                          (item.done || item.current) ? styles.lineDone : styles.lineFuture
                        ]} />
                      )}
                    </View>

                    {item.current && (
                      <View style={styles.currentPointer}>
                        <Ionicons name="caret-up" size={16} color="#D4AF37" />
                        <Text style={styles.hereText}>You are here</Text>
                      </View>
                    )}
                    
                    <Text style={[styles.timelineMonthText, item.current && styles.timelineMonthCurrent]}>
                      {item.month}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>

            {/* SECTION 2: UPCOMING APPOINTMENT CARD (FIX 4) */}
            <Text style={styles.sectionTitle}>Next Appointment</Text>
            <View style={styles.appointmentCard}>
              <View style={styles.appointmentHeader}>
                <View style={styles.iconCircle}>
                  <Ionicons name="leaf" size={24} color="#D4AF37" />
                </View>
                <View style={styles.appointmentDetails}>
                  <Text style={styles.appointmentTitle}>{DEMO_APPOINTMENT.title}</Text>
                  <Text style={styles.appointmentSub}>
                    {DEMO_APPOINTMENT.date} • {DEMO_APPOINTMENT.time}
                  </Text>
                  <Text style={styles.appointmentTech}>{DEMO_APPOINTMENT.stylist}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.bookingBtn}>
                <Text style={styles.bookingBtnText}>Booking History →</Text>
              </TouchableOpacity>
            </View>

            {/* SECTION 3: PROGRESS TRACKING CHARTS (FIX 4) */}
            <Text style={styles.sectionTitle}>Progress Tracking Charts</Text>
            <View style={styles.chartsRow}>
              <BarChart title="Skin Hydration (A-D)" data={DEMO_PROGRESS.skinData} labels={DEMO_PROGRESS.months} />
              <BarChart title="Hair Strength (A-D)" data={DEMO_PROGRESS.hairData} labels={DEMO_PROGRESS.months} />
            </View>

            {/* SECTION 4: GOAL PROGRESS (FIX 4) */}
            <Text style={styles.sectionTitle}>Goal Progress</Text>
            <View style={styles.goalCard}>
              <View style={styles.goalChartContainer}>
                <Progress.Circle
                  size={110}
                  progress={DEMO_PROGRESS.goalPercent / 100}
                  thickness={12}
                  color="#D4AF37"
                  unfilledColor="rgba(212, 175, 55, 0.1)"
                  borderWidth={0}
                  strokeCap="round"
                />
                <View style={styles.goalChartCenter}>
                  <Text style={styles.goalPercentText}>{DEMO_PROGRESS.goalPercent}%</Text>
                  <Text style={styles.goalSubText}>Complete</Text>
                </View>
              </View>
              
              <View style={styles.goalList}>
                <Text style={styles.goalListTitle}>Main Goals:</Text>
                {['Reduce pores', 'Even skin tone', 'Healthy shine'].map((goal, i) => (
                  <View key={i} style={styles.goalListItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#D4AF37" />
                    <Text style={styles.goalListText}>{goal}</Text>
                  </View>
                ))}
              </View>
            </View>

          </View>
        ) : (
          /* Stylist View */
          <View style={styles.stylistContainer}>
            <Text style={styles.sectionTitle}>Stylist Portal</Text>
            <Text style={styles.stylistSub}>Search customer by phone to update passport.</Text>

            <View style={styles.searchRow}>
              <TextInput 
                style={styles.searchInput}
                placeholder="Search phone (e.g. 9840012345)"
                placeholderTextColor="#A8B5A2"
                value={searchPhone}
                onChangeText={setSearchPhone}
                keyboardType="phone-pad"
              />
              <TouchableOpacity style={styles.searchBtn}>
                <Ionicons name="search" size={24} color="#0D2818" />
              </TouchableOpacity>
            </View>

            {/* Always show dummy form for demo if phone is typed */}
            {searchPhone.length > 5 && (
              <View style={styles.serviceFormCard}>
                <Text style={styles.formTitle}>Add Today's Service Notes</Text>
                
                <Text style={styles.formLabel}>Service Done</Text>
                <TextInput 
                  style={styles.formInput}
                  placeholder="e.g. Hydra-Glow Facial"
                  placeholderTextColor="#A8B5A2"
                  value={serviceNotes.service}
                  onChangeText={(t) => setServiceNotes({...serviceNotes, service: t})}
                />

                <Text style={styles.formLabel}>Products Used (comma separated)</Text>
                <TextInput 
                  style={styles.formInput}
                  placeholder="e.g. Naturals SPF, Argan Serum"
                  placeholderTextColor="#A8B5A2"
                  value={serviceNotes.products}
                  onChangeText={(t) => setServiceNotes({...serviceNotes, products: t})}
                />

                <Text style={styles.formLabel}>Personal Notes</Text>
                <TextInput 
                  style={[styles.formInput, styles.formInputMulti]}
                  placeholder="Skin responded well to steam..."
                  placeholderTextColor="#A8B5A2"
                  multiline
                  value={serviceNotes.notes}
                  onChangeText={(t) => setServiceNotes({...serviceNotes, notes: t})}
                />

                <TouchableOpacity style={styles.saveBtn}>
                  <Text style={styles.saveBtnText}>Save & Update Passport</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Custom Bar Chart Component using built-in Animated (FIX 4)
function BarChart({ title, data, labels }: { title: string, data: number[], labels: string[] }) {
  return (
    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>{title}</Text>
      <View style={styles.chartBarsContainer}>
        {data.map((val, i) => {
          // Animate height on mount
          const heightAnim = useRef(new Animated.Value(0)).current;
          
          useEffect(() => {
            Animated.timing(heightAnim, {
              toValue: val * 1.5, // Scale multiplier for visuals
              duration: 1000,
              delay: i * 100, // Staggered animation
              useNativeDriver: false, // height cannot use native driver
            }).start();
          }, []);

          return (
            <View key={i} style={styles.chartBarCol}>
              <View style={styles.chartBarTrack}>
                <Animated.View 
                  style={[
                    styles.chartBarFill, 
                    { height: heightAnim } // Animate height
                  ]} 
                />
              </View>
              <Text style={styles.chartLabel}>{labels[i]}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // FIX 1: Explicit Background Colors everywhere
  safeArea: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  scrollContent: {
    paddingBottom: 40,
    backgroundColor: '#0D2818',
  },
  customerContainer: {
    paddingHorizontal: 20,
    backgroundColor: '#0D2818',
  },
  stylistContainer: {
    paddingHorizontal: 20,
    backgroundColor: '#0D2818',
  },

  // Toggle Styles
  toggleContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#0D2818',
  },
  toggleWrapper: {
    flexDirection: 'row',
    backgroundColor: '#1B4332',
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  toggleActive: {
    backgroundColor: '#D4AF37',
  },
  toggleText: {
    color: '#A8B5A2',
    fontWeight: 'bold',
    fontSize: 14,
  },
  toggleTextActive: {
    color: '#0D2818',
  },

  // General Typography
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },

  // Timeline (Section 1)
  timelineWrapper: {
    backgroundColor: '#1B4332',
    borderRadius: 20,
    paddingVertical: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  timelineContent: {
    paddingHorizontal: 16,
  },
  timelineNodeContainer: {
    alignItems: 'center',
    width: 80,
    marginRight: 8,
    backgroundColor: 'transparent',
  },
  timelineServiceText: {
    color: '#A8B5A2',
    fontSize: 10,
    textAlign: 'center',
    height: 30,
    marginBottom: 4,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'transparent',
  },
  nodeCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    backgroundColor: '#1B4332',
  },
  nodeDone: {
    backgroundColor: '#D4AF37',
  },
  nodeCurrent: {
    backgroundColor: '#1B4332',
    borderWidth: 2,
    borderColor: '#D4AF37',
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  nodeCurrentInner: {
    width: 12,
    height: 12,
    backgroundColor: '#D4AF37',
    borderRadius: 6,
  },
  nodeFuture: {
    backgroundColor: '#1B4332',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
  },
  nodeLine: {
    height: 2,
    width: 64, // stretches to next node
    position: 'absolute',
    left: 24,
    zIndex: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  lineDone: {
    backgroundColor: '#D4AF37',
  },
  lineFuture: {
    backgroundColor: 'transparent',
    borderTopWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dotted',
  },
  currentPointer: {
    alignItems: 'center',
    marginTop: 4,
    backgroundColor: 'transparent',
  },
  hereText: {
    color: '#D4AF37',
    fontSize: 8,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  timelineMonthText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },
  timelineMonthCurrent: {
    color: '#D4AF37',
  },

  // Appointment Card (Section 2)
  appointmentCard: {
    backgroundColor: '#1B4332',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D4AF37',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  appointmentDetails: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  appointmentTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  appointmentSub: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  appointmentTech: {
    color: '#A8B5A2',
    fontSize: 12,
  },
  bookingBtn: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  bookingBtnText: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 14,
  },

  // Charts (Section 3)
  chartsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  chartCard: {
    backgroundColor: '#1B4332',
    borderRadius: 20,
    padding: 16,
    flex: 0.48, // slightly less than 50% for gap
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  chartTitle: {
    color: '#A8B5A2',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  chartBarsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120, // fixed height for bars to grow in
    backgroundColor: 'transparent',
  },
  chartBarCol: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  chartBarTrack: {
    height: 100, // max height
    justifyContent: 'flex-end',
    width: 16,
    backgroundColor: 'transparent',
  },
  chartBarFill: {
    width: 16,
    backgroundColor: '#D4AF37',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  chartLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 8,
  },

  // Goal Progress (Section 4)
  goalCard: {
    backgroundColor: '#1B4332',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  goalChartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 24,
    backgroundColor: 'transparent',
  },
  goalChartCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  goalPercentText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  goalSubText: {
    color: '#A8B5A2',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  goalList: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  goalListTitle: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  goalListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    backgroundColor: 'transparent',
  },
  goalListText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 8,
  },

  // Stylist View Styles
  stylistSub: {
    color: '#A8B5A2',
    fontSize: 14,
    marginBottom: 20,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1B4332',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginRight: 12,
  },
  searchBtn: {
    backgroundColor: '#D4AF37',
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceFormCard: {
    backgroundColor: '#1B4332',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  formTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  formLabel: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  formInput: {
    backgroundColor: '#0D2818',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
  },
  formInputMulti: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: {
    color: '#0D2818',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
