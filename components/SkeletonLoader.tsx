import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, DimensionValue } from 'react-native';

interface SkeletonProps {
  width?: DimensionValue;
  height?: DimensionValue;
  borderRadius?: number;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = 20, 
  borderRadius = 8,
  className = ""
}) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View 
      className={className}
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#1B4332',
          opacity,
        }
      ]}
    />
  );
};

export const CardSkeleton = () => (
  <View className="bg-card p-6 rounded-3xl border border-white/5 mb-6">
    <SkeletonLoader width="40%" height={12} className="mb-4" />
    <SkeletonLoader width="80%" height={24} className="mb-6" />
    <View className="flex-row justify-between">
      <SkeletonLoader width="45%" height={40} />
      <SkeletonLoader width="45%" height={40} />
    </View>
  </View>
);

export const ChartSkeleton = () => (
  <View className="bg-card p-6 rounded-3xl border border-white/5 mb-6 items-center">
    <SkeletonLoader width="60%" height={12} className="mb-8" />
    <View className="flex-row items-end justify-between w-full h-32 px-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <SkeletonLoader 
          key={i} 
          width={30} 
          height={`${20 + Math.random() * 60}%` as DimensionValue} 
          borderRadius={4} 
        />
      ))}
    </View>
  </View>
);
