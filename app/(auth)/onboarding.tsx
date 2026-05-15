// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ActivityIndicator, Dimensions, Animated, Easing, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { QUIZ_QUESTIONS } from '../../constants/questions';
import { generateProfileTags, calculateBeautyScore } from '../../lib/profileTagger';
import { updateProfile } from '../../lib/supabase';
import { Colors } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Animation Refs
  const slideAnim = useRef(new Animated.Value(width)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  useEffect(() => {
    // Animate slide in for questions
    slideAnim.setValue(width);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
      easing: Easing.out(Easing.poly(4)),
    }).start();

    // Animate progress bar
    const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  useEffect(() => {
    if (isAnalyzing) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [isAnalyzing]);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleNext = async () => {
    if (!selectedOption) return;

    const newAnswers = { ...answers, [currentQuestion.id]: selectedOption };
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsAnalyzing(true);
      
      const { skinTags, hairTags, lifestyleTags } = generateProfileTags(newAnswers);
      const allTags = [...skinTags, ...hairTags, ...lifestyleTags];
      const score = calculateBeautyScore(allTags, 0);

      // Simulate AI Processing
      setTimeout(async () => {
        // For the hackathon, we'll assume a demo user ID
        const demoUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
        
        await updateProfile(demoUserId, {
          skin_tags: skinTags,
          hair_tags: hairTags,
          lifestyle_tags: lifestyleTags,
          beauty_score: score,
          skin_type: newAnswers['q4'], // Basic mapping
        });

        router.replace('/(tabs)/home');
      }, 2000);
    }
  };

  if (isAnalyzing) {
    return (
      <View style={styles.container} className="justify-center items-center px-10">
        <ActivityIndicator size="large" color={Colors.gold} />
        <Animated.Text 
          style={{ opacity: fadeAnim, color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginTop: 24, textAlign: 'center' }}
        >
          Analysing your beauty profile...
        </Animated.Text>
        <Text style={{ color: Colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
          Claude AI is personalizing your 6-month journey
        </Text>
      </View>
    );
  }

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* App Logo/Name */}
        <Text style={styles.logo}>Aesthetica</Text>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>{currentStep + 1}/{QUIZ_QUESTIONS.length}</Text>
          <View style={styles.progressBarTrack}>
            <Animated.View 
              style={[styles.progressBarFill, { width: progressWidth }]} 
            />
          </View>
        </View>

        {/* Question Container */}
        <Animated.View 
          style={{ transform: [{ translateX: slideAnim }], flex: 1 }}
        >
          <Text style={styles.questionText}>
            {currentQuestion.question}
          </Text>

          <View>
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOption === option;
              return (
                <TouchableOpacity
                  key={option}
                  activeOpacity={0.7}
                  style={[
                    styles.optionCard,
                    isSelected ? styles.optionCardSelected : null
                  ]}
                  onPress={() => handleSelect(option)}
                >
                  <Text style={[
                    styles.optionText,
                    isSelected ? styles.optionTextSelected : null
                  ]}>
                    {String(option)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Animated.View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            disabled={!selectedOption}
            style={[styles.nextButton, !selectedOption && styles.nextButtonDisabled]}
            onPress={handleNext}
          >
            <Text style={[styles.nextButtonText, !selectedOption && styles.nextButtonTextDisabled]}>
              {currentStep === QUIZ_QUESTIONS.length - 1 ? 'Finish' : 'Next Question'}
            </Text>
          </TouchableOpacity>
          
          {currentStep > 0 && (
            <TouchableOpacity 
              style={styles.prevButton}
              onPress={() => setCurrentStep(currentStep - 1)}
            >
              <Text style={styles.prevButtonText}>Previous</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  logo: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  progressText: {
    color: '#D4AF37',
    fontWeight: 'bold',
  },
  progressBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 16,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 999,
  },
  questionText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  optionCard: {
    backgroundColor: '#1B4332',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionCardSelected: {
    backgroundColor: '#D4AF37',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 16,
    opacity: 1,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#0D2818',
  },
  bottomNav: {
    paddingVertical: 24,
  },
  nextButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: '#D4AF37',
  },
  nextButtonDisabled: {
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0D2818',
  },
  nextButtonTextDisabled: {
    color: 'rgba(13, 40, 24, 0.5)',
  },
  prevButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  prevButtonText: {
    color: '#A8B5A2',
    fontSize: 16,
  }
});
