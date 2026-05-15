// NO react-native-reanimated — use Animated from 'react-native' only
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  Animated, 
  Dimensions, 
  ActivityIndicator,
  Easing
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '../../constants/theme';
import { getProfile, saveRecommendation, getActiveUserId } from '../../lib/supabase';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

type ScanState = 'IDLE' | 'SCANNING_SKIN' | 'SCANNING_HAIR' | 'RESULTS';

export default function ScanScreen() {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const resultSlideAnim = useRef(new Animated.Value(300)).current;
  const moistureVal = useRef(new Animated.Value(0)).current;
  const fineLinesVal = useRef(new Animated.Value(0)).current;
  const porosityVal = useRef(new Animated.Value(0)).current;
  const damageVal = useRef(new Animated.Value(0)).current;
  const checkScaleAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(height)).current;

  const [permission, requestPermission] = useCameraPermissions();
  const [scanState, setScanState] = useState<ScanState>('IDLE');
  const [profile, setProfile] = useState<any>(null);
  const router = useRouter();

  const [moistureDisplay, setMoistureDisplay] = useState(0);
  const [fineLinesDisplay, setFineLinesDisplay] = useState(0);
  const [poreSize, setPoreSize] = useState('...');
  const [porosityDisplay, setPorosityDisplay] = useState('...');
  const [damageDisplay, setDamageDisplay] = useState(0);

  useEffect(() => {
    fetchProfile();
    startIdleAnimations();
  }, [getActiveUserId()]);

  useEffect(() => {
    const mListener = moistureVal.addListener(({ value }) => setMoistureDisplay(Math.floor(value)));
    const fListener = fineLinesVal.addListener(({ value }) => setFineLinesDisplay(Math.floor(value)));
    const dListener = damageVal.addListener(({ value }) => setDamageDisplay(Math.floor(value)));

    return () => {
      moistureVal.removeListener(mListener);
      fineLinesVal.removeListener(fListener);
      damageVal.removeListener(dListener);
    };
  }, []);

  const fetchProfile = async () => {
    const userId = getActiveUserId();
    const { data } = await getProfile(userId);
    setProfile(data);
  };

  const startIdleAnimations = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(scanLineAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  const startSkinScan = () => {
    setScanState('SCANNING_SKIN');
    
    moistureVal.setValue(0);
    fineLinesVal.setValue(0);
    
    const targetMoisture = profile?.skin_tags?.includes('dry_skin') ? 42 : 74;
    const targetLines = profile?.skin_tags?.includes('anti_aging') ? 3 : 1;
    const targetPore = profile?.skin_tags?.includes('oily_skin') ? 'Large' : 'Small';

    Animated.parallel([
      Animated.timing(moistureVal, { toValue: targetMoisture, duration: 4000, useNativeDriver: true }),
      Animated.timing(fineLinesVal, { toValue: targetLines, duration: 4000, useNativeDriver: true }),
    ]).start();

    setTimeout(() => {
      setPoreSize(targetPore);
    }, 2000);

    setTimeout(() => {
      completeScan('skin');
    }, 4000);
  };

  const startHairScan = () => {
    setScanState('SCANNING_HAIR');
    damageVal.setValue(0);
    checkScaleAnim.setValue(0);
    slideUpAnim.setValue(height);

    const targetDamage = profile?.hair_tags?.includes('chemical_damage') ? 8 : 2;
    const targetPorosity = profile?.hair_tags?.includes('high_porosity') ? 'High' : 'Low';

    Animated.timing(damageVal, { toValue: targetDamage, duration: 3000, useNativeDriver: true }).start();

    setTimeout(() => {
      setPorosityDisplay(targetPorosity);
    }, 1500);

    setTimeout(() => {
      completeScan('hair');
    }, 3000);
  };

  const completeScan = async (type: string) => {
    setScanState('RESULTS');
    
    const demoId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
    await saveRecommendation({
      customer_id: demoId,
      recommendation_type: 'scan_result',
      content: {
        type,
        timestamp: new Date().toISOString(),
        metrics: type === 'skin' ? { moistureDisplay, fineLinesDisplay, poreSize } : { damageDisplay, porosityDisplay }
      },
      valid_until: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    Animated.spring(checkScaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true
    }).start();

    Animated.timing(slideUpAnim, {
      toValue: 0,
      duration: 600,
      easing: Easing.out(Easing.back(1)),
      useNativeDriver: true
    }).start();
  };

  try {
    if (!permission) return <View style={styles.container} />;
    if (!permission.granted) {
      return (
        <View style={styles.container} className="justify-center items-center p-10">
          <Ionicons name="camera-outline" size={64} color={Colors.gold} />
          <Text className="text-white text-center text-xl font-bold mt-6">Camera Access Needed</Text>
          <Text className="text-textSecondary text-center mt-2 mb-8">
            We use the camera to analyze your skin and hair texture for a hyper-personalized routine.
          </Text>
          <TouchableOpacity className="bg-gold px-10 py-4 rounded-full" onPress={requestPermission}>
            <Text className="text-background font-bold">Grant Access</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const translateY = scanLineAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [height * 0.2, height * 0.8],
    });

    return (
      <View style={styles.container}>
        <CameraView style={StyleSheet.absoluteFill} facing="front" />
        
        {scanState === 'RESULTS' && (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(13, 40, 24, 0.7)' }]} />
        )}

        {scanState !== 'RESULTS' && (
          <View style={styles.overlay}>
            <Animated.View 
              style={[
                styles.detectionFrame,
                { transform: [{ scale: pulseAnim }] }
              ]} 
            />
            <Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />
          </View>
        )}

        {(scanState === 'SCANNING_SKIN' || scanState === 'SCANNING_HAIR') && (
          <View className="absolute left-6 top-1/4 gap-6">
            {scanState === 'SCANNING_SKIN' ? (
              <>
                <MetricBar label="Moisture" value={`${moistureDisplay}%`} />
                <MetricBar label="Fine Lines" value={fineLinesDisplay.toString()} />
                <MetricBar label="Pore Size" value={poreSize} />
              </>
            ) : (
              <>
                <MetricBar label="Porosity" value={porosityDisplay} />
                <MetricBar label="Moisture" value="Low" />
                <MetricBar label="Damage" value={`${damageDisplay}/10`} />
              </>
            )}
          </View>
        )}

        {scanState === 'RESULTS' && (
          <View className="flex-1 justify-center items-center mb-40">
            <Animated.View style={{ transform: [{ scale: checkScaleAnim }] }}>
              <View className="w-24 h-24 bg-gold rounded-full items-center justify-center">
                <Ionicons name="checkmark" size={60} color={Colors.background} />
              </View>
            </Animated.View>
            <Text className="text-white text-2xl font-bold mt-4">Scan Complete!</Text>
          </View>
        )}

        <SafeAreaView style={styles.bottomPanel}>
          {scanState === 'IDLE' && (
            <>
              <Text className="text-white font-medium text-center mb-6">Position your face in the frame</Text>
              <TouchableOpacity 
                className="bg-gold w-full py-4 rounded-full items-center"
                onPress={startSkinScan}
              >
                <Text className="text-background font-bold text-lg">Start Skin Scan</Text>
              </TouchableOpacity>
            </>
          )}

          {(scanState === 'SCANNING_SKIN' || scanState === 'SCANNING_HAIR') && (
            <View className="items-center pb-10">
              <ActivityIndicator color={Colors.gold} />
              <Text className="text-gold font-bold mt-4 tracking-widest">
                SCANNING{Array(3).fill('.').map((_, i) => i < (Date.now() / 500) % 4 ? '.' : '').join('')}
              </Text>
            </View>
          )}

          {scanState === 'RESULTS' && (
            <Animated.View 
              style={[
                styles.resultCard,
                { transform: [{ translateY: slideUpAnim }] }
              ]}
            >
              <Text className="text-gold font-bold text-xs uppercase tracking-widest mb-1">Results</Text>
              <Text className="text-white text-2xl font-bold mb-4">Your Beauty Profile</Text>
              
              <View className="flex-row justify-between mb-2">
                <Text className="text-textSecondary">Skin Type</Text>
                <Text className="text-white font-medium">{profile?.skin_type || 'Combination'}</Text>
              </View>
              <View className="flex-row justify-between mb-6">
                <Text className="text-textSecondary">Hair Health</Text>
                <Text className="text-white font-medium">{profile?.hair_health || 'Moderate'}</Text>
              </View>

              <View className="flex-row gap-3">
                <TouchableOpacity 
                  className="flex-1 bg-gold/10 border border-gold/30 py-4 rounded-2xl items-center"
                  onPress={startHairScan}
                >
                  <Text className="text-gold font-bold">Scan Hair</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  className="flex-1 bg-gold py-4 rounded-2xl items-center"
                  onPress={() => router.push('/(tabs)/home')}
                >
                  <Text className="text-background font-bold">Detailed Report</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}
        </SafeAreaView>
      </View>
    );
  } catch (error) {
    return (
      <SafeAreaView style={styles.container} className="justify-center items-center">
        <Ionicons name="alert-circle-outline" size={64} color={Colors.gold} />
        <Text className="text-white text-xl font-bold mt-4">Something went wrong</Text>
        <Text className="text-textSecondary mt-2">Please restart the scan.</Text>
      </SafeAreaView>
    );
  }
}

function MetricBar({ label, value }: { label: string, value: string }) {
  return (
    <View>
      <Text className="text-gold text-[10px] uppercase font-bold tracking-tighter">{label}</Text>
      <Text className="text-white text-xl font-bold">{value}</Text>
      <View className="w-16 h-1 bg-white/20 mt-1 rounded-full overflow-hidden">
        <View className="h-full bg-gold w-3/4 rounded-full" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D2818',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detectionFrame: {
    width: width * 0.7,
    height: height * 0.45,
    borderWidth: 2,
    borderColor: Colors.gold,
    borderRadius: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
  },
  scanLine: {
    position: 'absolute',
    width: width * 0.8,
    height: 2,
    backgroundColor: Colors.gold,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  resultCard: {
    backgroundColor: Colors.card,
    padding: 24,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  }
});
