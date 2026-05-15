import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';

interface PassportCardProps {
  name: string;
  id: string;
  skinType: string;
  hairHealth: string;
  avatarUrl?: string;
}

export const PassportCard: React.FC<PassportCardProps> = ({ 
  name, 
  id, 
  skinType, 
  hairHealth,
  avatarUrl 
}) => {
  return (
    <View className="w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10">
      <LinearGradient
        colors={['#1B4332', '#0D2818']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-6"
      >
        <View className="flex-row items-center mb-4">
          <View className="w-16 h-16 rounded-full border-2 border-gold p-1 mr-4">
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} className="w-full h-full rounded-full" />
            ) : (
              <View className="w-full h-full rounded-full bg-gold/20 items-center justify-center">
                <Text className="text-gold font-bold text-xl">{name.charAt(0)}</Text>
              </View>
            )}
          </View>
          <View>
            <Text className="text-white text-xl font-bold uppercase tracking-tight">{name}</Text>
            <Text className="text-gold text-xs font-medium tracking-widest uppercase">ID: NB-{id}</Text>
          </View>
        </View>

        <View className="h-[1px] bg-white/10 w-full mb-4" />

        <View className="flex-row justify-between">
          <View className="flex-1">
            <Text className="text-textSecondary text-[10px] uppercase font-bold mb-1">Skin Type</Text>
            <Text className="text-white font-medium">{skinType || 'Not Set'}</Text>
          </View>
          <View className="w-[1px] bg-white/10 h-full mx-4" />
          <View className="flex-1">
            <Text className="text-textSecondary text-[10px] uppercase font-bold mb-1">Hair Health</Text>
            <Text className="text-white font-medium">{hairHealth || 'Not Set'}</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};
