// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';

export default function LandingScreen() {
  const router = useRouter();

  const logoFade = useRef(new Animated.Value(0)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(20)).current;
  const buttonsFade = useRef(new Animated.Value(0)).current;
  const buttonsTranslate = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.timing(logoFade, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      Animated.timing(textFade, {
        toValue: 1,
        duration: 800,
        delay: 400,
        useNativeDriver: true,
      }),
      Animated.timing(textTranslate, {
        toValue: 0,
        duration: 800,
        delay: 400,
        useNativeDriver: true,
      }),
      Animated.timing(buttonsFade, {
        toValue: 1,
        duration: 800,
        delay: 800,
        useNativeDriver: true,
      }),
      Animated.timing(buttonsTranslate, {
        toValue: 0,
        duration: 800,
        delay: 800,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={['#1B4332', '#0D2818']}
        className="flex-1 justify-center items-center px-8"
      >
        <Animated.View 
          style={{ opacity: logoFade }}
          className="w-32 h-32 bg-gold rounded-3xl items-center justify-center mb-8 rotate-12 shadow-2xl"
        >
          <Text className="text-background font-bold text-6xl -rotate-12">BP</Text>
        </Animated.View>
        
        <Animated.View style={{ opacity: textFade, transform: [{ translateY: textTranslate }] }}>
          <Text className="text-white text-4xl font-bold text-center mb-2 tracking-tighter">
            Beauty <Text className="text-gold">Passport</Text>
          </Text>
          <Text className="text-textSecondary text-center text-lg mb-12 font-medium">
            Your Beauty. Remembered.
          </Text>
        </Animated.View>

        <Animated.View 
          style={{ width: '100%', opacity: buttonsFade, transform: [{ translateY: buttonsTranslate }] }}
        >
          <TouchableOpacity 
            className="w-full bg-gold py-5 rounded-full items-center mb-4 shadow-lg shadow-gold/20"
            onPress={() => router.push('/(auth)/onboarding')}
          >
            <Text className="text-background font-bold text-lg">Start Your Journey</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            className="w-full border border-gold/30 py-5 rounded-full items-center"
            onPress={() => router.push('/(auth)/login')}
          >
            <Text className="text-gold font-bold text-lg">Sign In</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text className="text-textSecondary/30 absolute bottom-12 text-[10px] uppercase tracking-widest font-bold">
          Exclusive to Naturals Salon
        </Text>
      </LinearGradient>
    </View>
  );
}
