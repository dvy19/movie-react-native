import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Genre } from '@/models/MovieModels';


export function GenreCard({
    id,
  name,
  } : Genre ) {
  return (
    <TouchableOpacity
      //onPress={}
      activeOpacity={0.85}
      /*
      className={`flex-row items-center px-4 py-2.5 rounded-2xl border ${
        isSelected
          ? 'bg-amber-500 border-amber-400 shadow-md shadow-amber-500/20'
          : 'bg-neutral-900 border-neutral-800'
      }`}
      */
    >
      <View
        className={`w-2 h-2 rounded-full mr-2 `}
      />
      <Text
        numberOfLines={1}
        className={`text-sm font-semibold tracking-wide`}
      >
        {name}
      </Text>
      
      
    </TouchableOpacity>
  );
}

export default GenreCard;