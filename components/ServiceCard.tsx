import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/theme';

interface ServiceCardProps {
  title: string;
  duration: string;
  price: string;
  onPress?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, duration, price, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="bg-card p-4 rounded-2xl border border-white/5 mb-3"
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-1">
          <Text className="text-white font-bold text-lg">{title}</Text>
          <Text className="text-textSecondary text-xs">{duration} • Naturals Recommended</Text>
        </View>
        <View className="bg-gold/10 px-3 py-1 rounded-lg border border-gold/20">
          <Text className="text-gold font-bold">{price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
