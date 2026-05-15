import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Colors } from '../constants/theme';

interface Milestone {
  month: string;
  goal: string;
  completed: boolean;
}

const milestones: Milestone[] = [
  { month: 'Month 1', goal: 'Skin Detox & Deep Cleansing', completed: true },
  { month: 'Month 2', goal: 'Barrier Repair & Hydration', completed: false },
  { month: 'Month 3', goal: 'Brightening & Pigment Correction', completed: false },
  { month: 'Month 4', goal: 'Anti-aging & Fine Line Focus', completed: false },
  { month: 'Month 5', goal: 'Texture Refinement', completed: false },
  { month: 'Month 6', goal: 'Maintenance & Glow', completed: false },
];

export const JourneyTimeline: React.FC = () => {
  return (
    <View className="py-4">
      {milestones.map((item, index) => (
        <View key={index} className="flex-row mb-6">
          <View className="items-center mr-4">
            <View 
              className={`w-6 h-6 rounded-full border-2 ${
                item.completed ? 'bg-gold border-gold' : 'border-gold/30'
              } items-center justify-center`}
            >
              {item.completed && <Text className="text-[10px]">✓</Text>}
            </View>
            {index !== milestones.length - 1 && (
              <View className="w-[2px] h-12 bg-gold/20" />
            )}
          </View>
          <View className="flex-1 bg-card/50 p-3 rounded-xl border border-white/5">
            <Text className="text-gold font-bold text-xs uppercase">{item.month}</Text>
            <Text className="text-white font-medium">{item.goal}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};
