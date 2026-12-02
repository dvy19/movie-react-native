import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { movieService } from '@/services/movieService';
import { MovieDetails, PopularMovie } from '@/models/MovieModels';


interface MoveDetailScreenProps {
  movie: PopularMovie;
  initialSaved?: boolean;
  onBack?: () => void;
  onToggleSave?: (movie: PopularMovie, isSaved: boolean) => Promise<void> | void;
  imageBaseUrl?: string;
  genreMap?: Record<number, string>;
}

const DEFAULT_GENRES: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

function resolveImageUri(
  path: string | null | undefined,
  baseUrl: string
): string | null 
{
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export default function MovieDetailScreen() {

  const { id } = useLocalSearchParams<{ id: string }>();

  console.log(id)

  //const [isSaved, setIsSaved] = useState(initialSaved);
  const [isSaving, setIsSaving] = useState(false);

  const[movie,setMovie]=useState<MovieDetails>()

  const getMovie=async(id:string)=>{

    try{
      
      const data=await movieService.getMovieDetails(id)

      console.log(data)

      setMovie(data)
    }
    catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    if (id) {
        getMovie(id);
    }
  } , [id])


  const imageBaseUrl = 'https://image.tmdb.org/t/p/w780'
  
  const backdropUri = resolveImageUri(movie?.backdrop_path , imageBaseUrl);
  const posterUri = resolveImageUri(
    movie?.poster_path,
    imageBaseUrl.replace('/w780', '/w500')
  );

  /*
  const handleSavePress = async () => {
    if (isSaving) return;
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    try {
      setIsSaving(true);
      await onToggleSave?.(movie, nextSaved);
    } catch {
      // Revert optimistic state if saving fails
      setIsSaved(!nextSaved);
    } finally {
      setIsSaving(false);
    }
  };
  */

  const genreMap=DEFAULT_GENRES

  const genreNames = movie?.genres?.map(
    genre => genre.name
  ) ?? [];

    const[isSaved, setIsSaved]=useState(false)
    
  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Top Bar with Back & Save Buttons */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-800/80 bg-neutral-950">
        <TouchableOpacity
          //onPress={onBack}
          activeOpacity={0.75}
          className="p-2 rounded-full bg-neutral-900 border border-neutral-800"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={20} color="#E5E5E5" />
        </TouchableOpacity>

        <Text
          numberOfLines={1}
          className="flex-1 mx-3 text-white text-base font-bold text-center"
        >
          Movie Details
        </Text>

        <TouchableOpacity
          //onPress={handleSavePress}
          disabled={isSaving}
          activeOpacity={0.8}
          className={`flex-row items-center px-3.5 py-2 rounded-full border`}

          accessibilityLabel={isSaved ? 'Remove saved movie' : 'Save movie'}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={16}
            color={isSaved ? '#0A0A0A' : '#FBBF24'}
          />
          <Text
            className={`ml-1.5 text-xs font-bold ${
              isSaved ? 'text-neutral-950' : 'text-amber-400'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Backdrop Banner */}
        <View className="w-full h-52 bg-neutral-900 border-b border-neutral-800/80">
          {backdropUri ? (
            <Image
              source={{ uri: backdropUri }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full items-center justify-center">
              <Ionicons name="film-outline" size={40} color="#525252" />
            </View>
          )}
        </View>

        <View className="px-4 -mt-10">
          {/* Poster + Core Title Header */}
          <View className="flex-row items-end gap-3.5 mb-4">
            <View className="w-24 h-36 rounded-xl overflow-hidden bg-neutral-900 border-2 border-neutral-800 shadow">
              {posterUri ? (
                <Image
                  source={{ uri: posterUri }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-full h-full items-center justify-center">
                  <Ionicons name="image-outline" size={24} color="#525252" />
                </View>
              )}
            </View>

            <View className="flex-1 pb-1">
              <Text className="text-white text-xl font-bold leading-6">
                {movie?.title}
              </Text>
              {movie?.original_title && movie.original_title !== movie.title ? (
                <Text
                  numberOfLines={1}
                  className="text-neutral-400 text-xs italic mt-1"
                >
                  Original: {movie.original_title}
                </Text>
              ) : null}

              <View className="flex-row flex-wrap items-center gap-2 mt-2">
                {movie?.release_date ? (
                  <View className="bg-neutral-900 border border-neutral-800 px-2.5 py-0.5 rounded-full">
                    <Text className="text-neutral-300 text-xs font-medium">
                      {movie.release_date}
                    </Text>
                  </View>
                ) : null}

                <View className="bg-neutral-900 border border-neutral-800 px-2.5 py-0.5 rounded-full">
                  <Text className="text-amber-400 text-xs font-bold uppercase">
                    {movie?.original_language}
                  </Text>
                </View>

                {movie?.adult ? (
                  <View className="bg-rose-500/15 border border-rose-500/50 px-2 py-0.5 rounded-full">
                    <Text className="text-rose-400 text-xs font-bold">
                      Adult (18+)
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>

          {/* Metrics Row: Rating, Votes, Popularity */}
          <View className="flex-row gap-2.5 mb-5">
            <View className="flex-1 bg-neutral-900 border border-neutral-800/90 rounded-2xl p-3 items-center">
              <View className="flex-row items-center">
                <Ionicons name="star" size={15} color="#F59E0B" />
                <Text className="text-white font-bold text-sm ml-1">
                  {movie?.vote_average.toFixed(1)}
                </Text>
              </View>
              <Text className="text-neutral-400 text-[11px] mt-1">
                {movie?.vote_count.toLocaleString()} votes
              </Text>
            </View>

            <View className="flex-1 bg-neutral-900 border border-neutral-800/90 rounded-2xl p-3 items-center">
              <View className="flex-row items-center">
                <Ionicons name="flame" size={15} color="#F59E0B" />
                <Text className="text-white font-bold text-sm ml-1">
                  {movie?.popularity.toFixed(1)}
                </Text>
              </View>
              <Text className="text-neutral-400 text-[11px] mt-1">
                Popularity
              </Text>
            </View>

            <View className="flex-1 bg-neutral-900 border border-neutral-800/90 rounded-2xl p-3 items-center">
              <Text className="text-white font-bold text-sm">#{movie?.id}</Text>
              <Text className="text-neutral-400 text-[11px] mt-1">Movie ID</Text>
            </View>
          </View>

          {/* Genres */}
          {movie?.genres ? (
            <View className="mb-5">
              <Text className="text-neutral-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Genres
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {genreNames?.length 
                  ? genreNames.map((name) => (
                      <View
                        key={name}
                        className="bg-amber-500/15 border border-amber-500/40 px-3 py-1 rounded-full"
                      >
                        <Text className="text-amber-400 text-xs font-semibold">
                          {name}
                        </Text>
                      </View>
                    ))
                  : movie.genres.map((gid) => (
                      <View
                        key={gid.id}
                        className="bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full"
                      >
                        <Text className="text-neutral-300 text-xs font-medium">
                          Genre #{gid.id}
                        </Text>
                      </View>
                    ))}
              </View>
            </View>
          ) : null}

          {/* Overview */}
          <View className="bg-neutral-900 border border-neutral-800/90 rounded-2xl p-4 mb-5">
            <Text className="text-white text-base font-bold mb-2">
              Overview
            </Text>
            <Text className="text-neutral-300 text-sm leading-6">
              {movie?.overview || 'No overview available.'}
            </Text>
          </View>

          {/* Additional Metadata & Flags */}
          <View className="bg-neutral-900 border border-neutral-800/90 rounded-2xl p-4">
            <Text className="text-white text-base font-bold mb-3">
              Additional Info
            </Text>

            <View className="flex-row justify-between py-2 border-b border-neutral-800/70">
              <Text className="text-neutral-400 text-xs">Original Title</Text>
              <Text className="text-neutral-200 text-xs font-medium">
                {movie?.original_title}
              </Text>
            </View>

            <View className="flex-row justify-between py-2 border-b border-neutral-800/70">
              <Text className="text-neutral-400 text-xs">Original Language</Text>
              <Text className="text-neutral-200 text-xs font-medium uppercase">
                {movie?.original_language}
              </Text>
            </View>

            <View className="flex-row justify-between py-2 border-b border-neutral-800/70">
              <Text className="text-neutral-400 text-xs">Release Date</Text>
              <Text className="text-neutral-200 text-xs font-medium">
                {movie?.release_date?? 'TBA'}
              </Text>
            </View>

            <View className="flex-row justify-between py-2 border-b border-neutral-800/70">
              <Text className="text-neutral-400 text-xs">Adult</Text>
              <Text className="text-neutral-200 text-xs font-medium">
                {movie?.adult ? 'Yes' : 'No'}
              </Text>
            </View>

            <View className="flex-row justify-between py-2 border-b border-neutral-800/70">
              <Text className="text-neutral-400 text-xs">Softcore</Text>
              <Text className="text-neutral-200 text-xs font-medium">
                {movie?.softcore ? 'Yes' : 'No'}
              </Text>
            </View>

            <View className="flex-row justify-between pt-2">
              <Text className="text-neutral-400 text-xs">Video</Text>
              <Text className="text-neutral-200 text-xs font-medium">
                {movie?.video ? 'Yes' : 'No'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

    
}