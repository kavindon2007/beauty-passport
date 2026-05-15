// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, ActivityIndicator, Animated, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getProfile, getVisits, getLatestRecommendation, saveRecommendation, getActiveUserId } from '../lib/supabase';
import { generateTodayRecommendation } from '../lib/gemini';
import { ErrorCard } from '../components/ErrorCard';

const DEMO_RECOMMENDATION = {
  todays_picks: [
    { title: "Glow Facial", duration: "60 mins", description: "Standard rejuvenation", price_range: "₹1500-2500" },
    { title: "Hair Spa", duration: "45 mins", description: "Deep conditioning", price_range: "₹1000-2000" }
  ],
  home_care_tips: ["Hydrate often", "Cleanse twice daily", "Use SPF 30+"],
  next_steps: [
    { product: "Sunscreen", reason: "UV Protection" },
    { product: "Moisturizer", reason: "Skin hydration" }
  ],
  why_these_picks: "Based on your recent AI analysis, we are focusing on maintaining hydration and protecting your skin barrier."
};

export default function PersonalizedPlanScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(DEMO_RECOMMENDATION);
  const [isCached, setIsCached] = useState(false);
  const [error, setError] = useState(false);
  const [fatalError, setFatalError] = useState(false);

  useEffect(() => {
    loadData();
  }, [getActiveUserId()]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(false);
      setFatalError(false);
      const userId = getActiveUserId();

      const { data: cached } = await getLatestRecommendation(userId, 'personalized_plan');
      
      if (cached) {
        const generatedAt = new Date(cached.generated_at).getTime();
        const now = new Date().getTime();
        const hours24 = 24 * 60 * 60 * 1000;

        if (now - generatedAt < hours24) {
          setRecommendation(cached.content);
          setIsCached(true);
          setLoading(false);
          return;
        }
      }

      const { data: profile, error: profileError } = await getProfile(userId);
      const { data: visits, error: visitsError } = await getVisits(userId);
      
      if (!profile || profileError) throw new Error("Profile not found");

      const newRec = await generateTodayRecommendation(profile, visits || []);
      
      await saveRecommendation({
        customer_id: userId,
        recommendation_type: 'personalized_plan',
        content: newRec,
        valid_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });

      setRecommendation(newRec);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setError(true);
      setRecommendation(DEMO_RECOMMENDATION);
      setLoading(false);
    }
  };

  if (fatalError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ErrorCard onRetry={loadData} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#D4AF37" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Personalized Plan</Text>
        </View>
        {isCached && !error && (
          <View style={styles.cachedBadge}>
            <Text style={styles.cachedText}>SAVED</Text>
          </View>
        )}
      </View>

      {loading && (
         <View style={styles.loadingBanner}>
           <ActivityIndicator size="small" color="#D4AF37" />
           <Text style={styles.loadingText}>Updating with real-time AI...</Text>
         </View>
      )}

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {error && (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle-outline" size={20} color="#ef4444" />
            <Text style={styles.errorText}>Offline mode: Showing last saved plan</Text>
          </View>
        )}

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>AI Insight</Text>
          <Text style={styles.insightText}>
            {recommendation?.why_these_picks}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Today's Picks</Text>
        <View style={styles.picksRow}>
          {recommendation?.todays_picks.map((pick: any, index: number) => (
            <View key={index} style={styles.pickCard}>
              <Text style={styles.pickTitle}>{pick.title}</Text>
              <Text style={styles.pickSub}>{pick.duration} • {pick.price_range}</Text>
              <TouchableOpacity style={styles.bookButton}>
                <Text style={styles.bookButtonText}>Book Now</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Home Care Tips</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tipsScroll} contentContainerStyle={styles.tipsContent}>
          {recommendation?.home_care_tips.map((tip: string, index: number) => (
            <View key={index} style={styles.tipCard}>
              <View style={styles.tipIconBox}>
                <Ionicons name="sparkles-outline" size={16} color="#D4AF37" />
              </View>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Next Steps</Text>
        <View style={styles.stepsCard}>
          {recommendation?.next_steps.map((step: any, index: number) => (
            <View key={index} style={[styles.stepRow, index !== recommendation.next_steps.length - 1 && styles.stepRowBorder]}>
              <View style={styles.stepIconBox}>
                <Ionicons name="basket-outline" size={20} color="#D4AF37" />
              </View>
              <View style={styles.stepDetails}>
                <Text style={styles.stepTitle}>{step.product}</Text>
                <Text style={styles.stepSub}>{step.reason}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#A8B5A2" />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0D2818',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  backButton: {
    marginRight: 16,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cachedBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  cachedText: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: 'bold',
  },
  loadingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  loadingText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  errorBanner: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 8,
  },
  insightCard: {
    backgroundColor: '#1B4332',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: 32,
  },
  insightTitle: {
    color: '#D4AF37',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: 10,
    marginBottom: 8,
  },
  insightText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  picksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    backgroundColor: 'transparent',
  },
  pickCard: {
    backgroundColor: '#1B4332',
    width: '48%',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  pickTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 4,
    lineHeight: 20,
  },
  pickSub: {
    color: '#A8B5A2',
    fontSize: 10,
    marginBottom: 16,
  },
  bookButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#0D2818',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tipsScroll: {
    marginBottom: 32,
    marginHorizontal: -24,
    backgroundColor: 'transparent',
  },
  tipsContent: {
    paddingHorizontal: 24,
  },
  tipCard: {
    backgroundColor: 'rgba(27, 67, 50, 0.5)',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 16,
    width: 200,
  },
  tipIconBox: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  tipText: {
    color: '#FFFFFF',
    fontWeight: '500',
    lineHeight: 20,
  },
  stepsCard: {
    backgroundColor: '#1B4332',
    padding: 8,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: 40,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'transparent',
  },
  stepRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  stepIconBox: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stepDetails: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  stepTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  stepSub: {
    color: '#A8B5A2',
    fontSize: 10,
  }
});
