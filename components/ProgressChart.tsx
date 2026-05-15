import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { Colors } from '../constants/theme';

const { width } = Dimensions.get('window');

interface ProgressChartProps {
  data: { label: string; value: number }[];
  title: string;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data, title }) => {
  const maxVal = Math.max(...data.map(d => d.value));

  return (
    <View className="bg-card p-4 rounded-3xl border border-white/5 my-4">
      <Text className="text-white font-bold mb-4">{title}</Text>
      <View className="flex-row items-end justify-between h-32 px-2">
        {data.map((item, index) => (
          <View key={index} className="items-center">
            <View 
              className="bg-gold rounded-t-lg"
              style={{ 
                height: `${(item.value / maxVal) * 100}%`,
                width: (width - 120) / data.length
              }} 
            />
            <Text className="text-textSecondary text-[10px] mt-2">{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
