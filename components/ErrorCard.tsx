import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';

interface ErrorCardProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorCard: React.FC<ErrorCardProps> = ({ 
  message = "Something went wrong while fetching your beauty data.", 
  onRetry 
}) => {
  return (
    <View className="bg-card p-8 rounded-3xl border border-red-500/20 items-center justify-center my-10 mx-6">
      <View className="bg-red-500/10 w-16 h-16 rounded-full items-center justify-center mb-6">
        <Ionicons name="alert-circle" size={32} color="#ef4444" />
      </View>
      <Text className="text-white text-xl font-bold mb-2 text-center">Oops!</Text>
      <Text className="text-textSecondary text-center mb-8 leading-5">
        {message}
      </Text>
      <TouchableOpacity 
        className="bg-gold px-10 py-4 rounded-full"
        onPress={onRetry}
      >
        <Text className="text-background font-bold">Tap to Retry</Text>
      </TouchableOpacity>
    </View>
  );
};
