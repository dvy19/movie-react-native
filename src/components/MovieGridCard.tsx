import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface MovieItem {
  id: number;
  title: string;
  backdrop_path: string | null;
  popularity: number;
  original_language: string;
  adult: boolean;
  release_date: string;
}


export default function MovieGridCard({
  id,title,backdrop_path, popularity, original_language, adult, release_date
  //imageBaseUrl = 'https://image.tmdb.org/t/p/w500',
}: MovieItem) {
 

  const backdropUri = backdrop_path
    ? backdrop_path.startsWith('http')
      ? backdrop_path
      : `${backdrop_path}`
    : null;

  const releaseYear = release_date ? release_date.split('-')[0] : null;

  return (
    <TouchableOpacity
      //onPress={() => onPress?.(movie)}
      activeOpacity={0.85}
      className="flex-1 bg-neutral-900 border border-neutral-800/90 rounded-2xl overflow-hidden"
    >
      {/* Backdrop Image */}
      <View className="relative w-full h-28 bg-neutral-800">
        {backdropUri ? (
          <Image
            source={{ uri: backdropUri }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full items-center justify-center bg-neutral-900">
            <Ionicons name="film-outline" size={28} color="#525252" />
          </View>
        )}

        {/* Popularity Pill Badge */}
        <View className="absolute top-2 right-2 flex-row items-center bg-neutral-950/85 border border-neutral-700/80 px-2 py-0.5 rounded-full">
          <Ionicons name="flame" size={11} color="#F59E0B" />
          <Text className="text-amber-400 text-[11px] font-bold ml-1">
            {popularity.toFixed(1)}
          </Text>
        </View>

        {/* Adult Badge (if applicable) */}
        {adult ? (
          <View className="absolute top-2 left-2 bg-rose-600/90 px-1.5 py-0.5 rounded">
            <Text className="text-white text-[10px] font-extrabold">18+</Text>
          </View>
        ) : null}
      </View>

      {/* Movie Info */}
      <View className="p-3 justify-between flex-1">
        <Text
          numberOfLines={2}
          className="text-white font-bold text-sm leading-5 mb-2"
        >
          {title}
        </Text>

        <View className="flex-row items-center justify-between pt-2 border-t border-neutral-800/80">
          <Text className="text-neutral-400 text-[11px] font-medium uppercase">
            {original_language || 'N/A'}
          </Text>
          {releaseYear ? (
            <Text className="text-neutral-400 text-[11px]">{releaseYear}</Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}