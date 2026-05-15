// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  SafeAreaView, 
  TouchableOpacity, 
  Animated, 
  Easing, 
  StyleSheet 
} from 'react-native';
import { PassportCard } from '../../components/PassportCard';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

// DEMO DATA
const DEMO_PROFILE = {
  name: 'Priya Sharma',
  id: 'NB-2458',
  beautyScore: 8.4,
  skinType: 'Combined / Oily T-Zone',
  hairHealth: 'Strong',
  visits: [
    { date: 'Oct 12', service: 'Keratin Treatment', branch: 'Anna Nagar', rating: 5 },
    { date: 'Sep 3', service: 'Deep Conditioning', branch: 'T Nagar', rating: 4 },
    { date: 'Aug 15', service: 'Hair Colour', branch: 'Velachery', rating: 5 },
    { date: 'Jul 20', service: 'Scalp Treatment', branch: 'Anna Nagar', rating: 4 },
  ]
};

export default function HomeScreen() {
  const router = useRouter();
  const scoreAnim = useRef(new Animated.Value(0)).current;
  const [displayScore, setDisplayScore] = React.useState(0);

  useEffect(() => {
    scoreAnim.addListener(({ value }) => {
      setDisplayScore(parseFloat(value.toFixed(1)));
    });
    Animated.timing(scoreAnim, {
      toValue: DEMO_PROFILE.beautyScore,
      duration: 1500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();

    return () => {
      scoreAnim.removeAllListeners();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerSubText}>Naturals Exclusive</Text>
            <Text style={styles.headerTitle}>Hello, {DEMO_PROFILE.name.split(' ')[0]}</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={20} color="#D4AF37" />
          </TouchableOpacity>
        </View>

        {/* Passport Card */}
        <View style={styles.sectionContainer}>
          <PassportCard 
            name={DEMO_PROFILE.name}
            id={DEMO_PROFILE.id}
            skinType={DEMO_PROFILE.skinType}
            hairHealth={DEMO_PROFILE.hairHealth}
          />
        </View>

        {/* Beauty Score Gauge */}
        <View style={styles.scoreGaugeCard}>
          <View style={styles.scoreGaugeInner}>
            <Progress.Circle
              size={180}
              progress={displayScore / 10}
              thickness={12}
              color="#D4AF37"
              unfilledColor="rgba(212, 175, 55, 0.1)"
              borderWidth={0}
              strokeCap="round"
            />
            <View style={styles.scoreCenter}>
              <Text style={styles.scoreText}>{displayScore}</Text>
              <Text style={styles.scoreLabel}>Beauty Score</Text>
            </View>
          </View>
        </View>

        {/* My Analysis Section */}
        <Text style={styles.sectionTitle}>My Analysis</Text>
        <View style={styles.analysisRow}>
          <AnalysisCard icon="scan-outline" label="Skin Scan" onPress={() => router.push('/(tabs)/scan')} />
          <AnalysisCard icon="water-outline" label="Hair Check" onPress={() => router.push('/(tabs)/scan')} />
          <AnalysisCard icon="leaf-outline" label="Allergies" onPress={() => router.push('/(tabs)/scan')} />
        </View>

        {/* Personalized Plan Banner */}
        <TouchableOpacity 
          style={styles.planBanner}
          onPress={() => router.push('/personalized-plan')}
        >
          <View style={styles.planBannerTextContainer}>
            <Text style={styles.planBannerTitle}>
              Sneak peek into your recommended routine
            </Text>
            <Text style={styles.planBannerSub}>Based on your AI Skin Analysis</Text>
          </View>
          <View style={styles.planBannerIcon}>
            <Ionicons name="arrow-forward" size={24} color="#D4AF37" />
          </View>
        </TouchableOpacity>

        {/* Past Services History */}
        <Text style={styles.sectionTitle}>Past Services History</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.horizontalScroll}
          contentContainerStyle={styles.horizontalScrollContent}
        >
          {DEMO_PROFILE.visits.map((visit, index) => (
            <HistoryCard key={index} visit={visit} />
          ))}
          <View style={styles.predictiveCard}>
            <View style={styles.predictiveIconContainer}>
              <Ionicons name="calendar" size={24} color="#D4AF37" />
            </View>
            <Text style={styles.predictiveLabel}>Predictive Repurchase</Text>
            <Text style={styles.predictiveDate}>Nov 15, 2026</Text>
          </View>
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

function AnalysisCard({ icon, label, onPress }: { icon: any, label: string, onPress: () => void }) {
  return (
    <View style={styles.analysisCard}>
      <View style={styles.analysisIconContainer}>
        <Ionicons name={icon} size={20} color="#D4AF37" />
      </View>
      <Text style={styles.analysisLabel}>{label}</Text>
      <TouchableOpacity 
        style={styles.analysisBtn}
        onPress={onPress}
      >
        <Text style={styles.analysisBtnText}>START</Text>
      </TouchableOpacity>
    </View>
  );
}

function HistoryCard({ visit }: { visit: { date: string, service: string, branch: string, rating: number } }) {
  return (
    <View style={styles.historyCard}>
      <Text style={styles.historyDate}>{visit.date}</Text>
      <Text style={styles.historyService} numberOfLines={1}>{visit.service}</Text>
      <Text style={styles.historyBranch}>{visit.branch}</Text>
      <View style={styles.historyRatingRow}>
        {[...Array(5)].map((_, i) => (
          <Ionicons 
            key={i} 
            name="star" 
            size={12} 
            color={i < visit.rating ? '#D4AF37' : 'rgba(255, 255, 255, 0.1)'} 
          />
        ))}
      </View>
    </View>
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
    paddingBottom: 40,
    paddingHorizontal: 24,
    backgroundColor: '#0D2818',
  },
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: 'transparent',
  },
  headerTextContainer: {
    backgroundColor: 'transparent',
  },
  headerSubText: {
    color: '#A8B5A2',
    fontSize: 14,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  notificationBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#1B4332',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },

  // Sections
  sectionContainer: {
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },

  // Score Gauge
  scoreGaugeCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
    paddingVertical: 16,
    backgroundColor: 'rgba(27, 67, 50, 0.3)',
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  scoreGaugeInner: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  scoreCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  scoreLabel: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 4,
  },

  // Analysis Cards
  analysisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    backgroundColor: 'transparent',
  },
  analysisCard: {
    backgroundColor: '#1B4332',
    width: '31%',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
  },
  analysisIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  analysisLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 12,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  analysisBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
  },
  analysisBtnText: {
    color: '#0D2818',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Plan Banner
  planBanner: {
    backgroundColor: '#D4AF37',
    padding: 24,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  planBannerTextContainer: {
    flex: 1,
    paddingRight: 16,
    backgroundColor: 'transparent',
  },
  planBannerTitle: {
    color: '#0D2818',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24,
  },
  planBannerSub: {
    color: 'rgba(13, 40, 24, 0.7)',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  planBannerIcon: {
    backgroundColor: '#0D2818',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // History Scroll
  horizontalScroll: {
    marginBottom: 80,
    marginHorizontal: -24,
    backgroundColor: 'transparent',
  },
  horizontalScrollContent: {
    paddingHorizontal: 24,
  },
  historyCard: {
    backgroundColor: '#1B4332',
    width: 192,
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 16,
  },
  historyDate: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 10,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  historyService: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  historyBranch: {
    color: '#A8B5A2',
    fontSize: 10,
    marginBottom: 16,
  },
  historyRatingRow: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  
  // Predictive Card
  predictiveCard: {
    backgroundColor: '#1B4332',
    width: 192,
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    marginRight: 48, // Extra padding at end
    alignItems: 'center',
    justifyContent: 'center',
  },
  predictiveIconContainer: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  predictiveLabel: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
    textAlign: 'center',
  },
  predictiveDate: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  }
});
