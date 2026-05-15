import React from 'react';
import { View, Text } from 'react-native';
import * as Progress from 'react-native-progress';
import { Colors } from '../constants/theme';

interface BeautyScoreProps {
  score: number;
  label: string;
}

export const BeautyScore: React.FC<BeautyScoreProps> = ({ score, label }) => {
  return (
    <View className="items-center justify-center p-4">
      <Progress.Circle
        size={120}
        progress={score / 10}
        thickness={8}
        color={Colors.gold}
        unfilledColor="rgba(212, 175, 55, 0.1)"
        borderWidth={0}
      />
      <View className="absolute items-center justify-center">
        <Text className="text-white text-3xl font-bold">{score}</Text>
        <Text className="text-textSecondary text-[10px] uppercase">{label}</Text>
      </View>
    </View>
  );
};
