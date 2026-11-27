import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Survey } from '@/models/CommModels';


function formatSurveyDate(dateString?: string): string {
  if (!dateString) return 'TBD';
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function getSurveyStatus(startStr?: string, endStr?: string) {
  const now = new Date();
  const start = startStr ? new Date(startStr) : null;
  const end = endStr ? new Date(endStr) : null;

  if (end && !Number.isNaN(end.getTime()) && now > end) {
    return {
      label: 'Closed',
      badgeBg: 'bg-neutral-800/90 border-neutral-700',
      textColor: 'text-neutral-400',
      dotColor: 'bg-neutral-500',
      isClosed: true,
    };
  }

  if (start && !Number.isNaN(start.getTime()) && now < start) {
    return {
      label: 'Upcoming',
      badgeBg: 'bg-amber-500/15 border-amber-500/30',
      textColor: 'text-amber-400',
      dotColor: 'bg-amber-400',
      isClosed: false,
    };
  }

  return {
    label: 'Live Poll',
    badgeBg: 'bg-emerald-500/15 border-emerald-500/30',
    textColor: 'text-emerald-400',
    dotColor: 'bg-emerald-400',
    isClosed: false,
  };
}

interface SurveyCardProps {
  title: string;
  movie: string;
  movie_image: string | null;
  start_date: string;
  end_date: string;
}

export default function SurveyCard({
  title,
  movie,
  movie_image,
  start_date,
  end_date,
} : SurveyCardProps) {

  const effectiveStart = start_date ??"";
  const status = getSurveyStatus(effectiveStart, end_date);

  return (
    <TouchableOpacity
      //onPress={}
      activeOpacity={0.85}
      className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden mb-4 shadow-lg shadow-black/40"
    >
      {/* Top Poster Banner */}
      <View className="relative h-44 w-full bg-neutral-950">
        {movie_image ? (
          <Image
            source={{ uri: movie_image }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full items-center justify-center bg-neutral-900">
            <Ionicons name="film-outline" size={36} color="#525252" />
          </View>
        )}

        {/* Dark Scrim Overlay */}
        <View className="absolute inset-0 bg-neutral-950/35" />

        {/* Status Pill (Top Left) */}
        <View
          className={`absolute top-3 left-3 flex-row items-center px-3 py-1 rounded-full border ${status.badgeBg}`}
        >
          <View className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status.dotColor}`} />
          <Text className={`text-xs font-semibold tracking-wide ${status.textColor}`}>
            {status.label}
          </Text>
        </View>

        {/* Movie Tag (Bottom Left on Poster) */}
        <View className="absolute bottom-3 left-3 right-3 flex-row items-center">
          <View className="flex-row items-center bg-neutral-950/85 border border-neutral-800 px-3 py-1.5 rounded-xl max-w-full">
            <Ionicons name="film-outline" size={14} color="#f59e0b" />
            <Text
              numberOfLines={1}
              className="text-amber-400 text-xs font-semibold ml-1.5 tracking-wide"
            >
              {movie}
            </Text>
          </View>
        </View>
      </View>

      {/* Card Body */}
      <View className="p-4">
        <Text
          numberOfLines={2}
          className="text-white text-lg font-bold tracking-tight leading-6"
        >
          {title}
        </Text>

        {/* Date Range & CTA Footer */}
        <View className="flex-row items-center justify-between mt-4 pt-3.5 border-t border-neutral-800/80">
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={15} color="#737373" />
            <Text className="text-neutral-400 text-xs font-medium ml-1.5">
              {formatSurveyDate(effectiveStart)} — {formatSurveyDate(end_date)}
            </Text>
          </View>

          <View
            className={`flex-row items-center px-3.5 py-1.5 rounded-xl ${
              status.isClosed
                ? 'bg-neutral-800'
                : 'bg-amber-500 shadow-sm shadow-amber-500/20'
            }`}
          >
            <Text
              className={`text-xs font-bold tracking-wide ${
                status.isClosed ? 'text-neutral-400' : 'text-neutral-950'
              }`}
            >
              {status.isClosed ? 'View Results' : 'Vote Now'}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={14}
              color={status.isClosed ? '#a3a3a3' : '#0a0a0a'}
              style={{ marginLeft: 2 }}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}