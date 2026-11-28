import React, { useEffect, useState } from 'react';
import { FlatList, View, Text } from 'react-native';
import {  Image, TouchableOpacity } from 'react-native';


export function MovieList({
 
  scrollEnabled = true,
  emptyText = 'No movies available.',
}) {

    const[movies,setMovies]=useState<PopularMovie[]>()

    const getMovies=async()=>{

        try{
            const movie=await movieService.getMovies()

            setMovies(movie.results)
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getMovies()
    } , [])
  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => String(item.id)}
      scrollEnabled={scrollEnabled}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View className="h-4" />}
      renderItem={({ item }) => (
        <MovieCard movie={item} />
      )}
      ListEmptyComponent={
        <View className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 items-center">
          <Text className="text-neutral-400 text-sm">{emptyText}</Text>
        </View>
      }
    />
  );
}


import { Ionicons } from '@expo/vector-icons';
import { PopularMovie } from '@/models/MovieModels';
import { movieService } from '@/services/movieService';

export interface MovieItem {
  id: string | number;
  title: string;
  adult: boolean;
  original_language?: string;
  release_date: string;
  backdrop_path: string;
}

interface MovieCardProps {
  movie: PopularMovie;
  onPress?: (movie: MovieItem) => void;
}

const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w780';

function resolveBackdropUri(backdropPath?: string): string | null {
  if (!backdropPath) return null;
  if (backdropPath.startsWith('http://') || backdropPath.startsWith('https://')) {
    return backdropPath;
  }
  const normalizedPath = backdropPath.startsWith('/')
    ? backdropPath
    : `/${backdropPath}`;
  return `${TMDB_BACKDROP_BASE}${normalizedPath}`;
}

function formatReleaseYearOrDate(releaseDate?: string): string {
  if (!releaseDate) return 'Release TBD';
  const parsed = new Date(releaseDate);
  if (Number.isNaN(parsed.getTime())) return releaseDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function MovieCard({ movie, onPress }: MovieCardProps) {
  const imageUri = resolveBackdropUri(movie.backdrop_path ??"");
  const languageCode = (
    movie.original_language ??
    'N/A'
  ).toUpperCase();

  return (
    <TouchableOpacity
      //onPress={() => onPress?.(movie)}
      activeOpacity={0.85}
      className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-lg shadow-black/40"
    >
      {/* Backdrop Image */}
      <View className="relative h-48 w-full bg-neutral-950">
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full items-center justify-center bg-neutral-900">
            <Ionicons name="videocam-outline" size={36} color="#525252" />
          </View>
        )}

        <View className="absolute inset-0 bg-neutral-950/30" />

        {/* Adult / Rating Badge */}
        <View
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg border ${
            movie.adult
              ? 'bg-red-500/20 border-red-500/40'
              : 'bg-neutral-950/85 border-neutral-700'
          }`}
        >
          <Text
            className={`text-xs font-bold tracking-wider ${
              movie.adult ? 'text-red-400' : 'text-neutral-300'
            }`}
          >
            {movie.adult ? '18+ ADULT' : 'ALL AGES'}
          </Text>
        </View>

        {/* Original Language Pill */}
        <View className="absolute bottom-3 left-3 flex-row items-center bg-neutral-950/85 border border-neutral-800 px-2.5 py-1 rounded-lg">
          <Ionicons name="language-outline" size={14} color="#f59e0b" />
          <Text className="text-amber-400 text-xs font-semibold ml-1.5 tracking-wide">
            {languageCode}
          </Text>
        </View>
      </View>

      {/* Movie Metadata */}
      <View className="p-4">
        <Text
          numberOfLines={2}
          className="text-white text-lg font-bold tracking-tight leading-6"
        >
          {movie.title}
        </Text>

        <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-neutral-800/80">
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={15} color="#737373" />
            <Text className="text-neutral-400 text-xs font-medium ml-1.5">
              {formatReleaseYearOrDate(movie.release_date ?? "")}
            </Text>
          </View>

          <View className="flex-row items-center">
            <Text className="text-amber-400 text-xs font-semibold mr-1">
              Details
            </Text>
            <Ionicons name="chevron-forward" size={14} color="#f59e0b" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}


export default MovieList;