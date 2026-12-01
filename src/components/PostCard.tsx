import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Post } from '@/models/CommModels';



export default function PostCard(
    { title , comments_count,  content, image,  category, likes_count , user , id}: Post) {
  

        const[isLiked , setIsLiked]=useState(false)

  const fallbackInitial = (user.email || user.email || '?')
    .charAt(0)
    .toUpperCase();

  return (
    <TouchableOpacity
     // activeOpacity={onPressPost ? 0.92 : 1}
     // onPress={() => onPressPost?.(post)}
      className="bg-neutral-900 border border-neutral-800/90 rounded-2xl p-4 mb-4"
    >
      {/* Header: User Profile, Email & Category Tag */}
      <View className="flex-row items-center justify-between gap-2 mb-3">
        <View className="flex-row items-center flex-1 min-w-0">
          {user.email  ? (
            <Image
              source={{ uri: user.email}}
              className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700"
              resizeMode="cover"
            />
          ) : (
            <View className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/40 items-center justify-center">
              <Text className="text-amber-400 font-bold text-sm">
                {fallbackInitial}
              </Text>
            </View>
          )}

          <View className="ml-3 flex-1 min-w-0">
            {user.email ? (
              <Text
                numberOfLines={1}
                className="text-white font-semibold text-sm"
              >
                {user.email}
              </Text>
            ) : null}

            <Text
              numberOfLines={1}
              className="text-neutral-400 text-xs"
            >
              {user.email}
            </Text>

            

            { /* ? (
              <Text className="text-neutral-500 text-[11px] mt-0.5">
                {createdAt}
              </Text>
            ) : "just now" */}

          </View>
        </View>

        {/* Category Tag */}
        <View className="bg-amber-500/15 border border-amber-500/40 px-3 py-1 rounded-full shrink-0">
          <Text className="text-amber-400 text-xs font-semibold">
            {category}
          </Text>
        </View>
      </View>

      {/* Post Title & Content */}
      <Text className="text-white text-base font-bold leading-6 mb-1.5">
        {title}
      </Text>
      <Text
        numberOfLines={4}
        className="text-neutral-300 text-sm leading-5 mb-3"
      >
        {content}
      </Text>

      {/* Optional Post Image */}
      {image ? (
        <View className="rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950 mb-3">
          <Image
            source={{ uri: image.uri }}
            className="w-full h-48"
            resizeMode="cover"
          />
        </View>
      ) : null}

      {/* Footer: Like & Comment Actions */}
      <View className="flex-row items-center justify-between pt-2.5 border-t border-neutral-800/80">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            //onPress={() => onLike?.(id)}
            activeOpacity={0.75}
            className={`flex-row items-center px-3.5 py-1.5 rounded-full border ${
              isLiked
                ? 'bg-rose-500/15 border-rose-500/50'
                : 'bg-neutral-950/70 border-neutral-800'
            }`}
            accessibilityLabel={isLiked ? 'Unlike post' : 'Like post'}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={17}
              color={isLiked ? '#FB7185' : '#A3A3A3'}
            />
            <Text
              className={`ml-1.5 text-xs font-semibold ${
                isLiked ? 'text-rose-400' : 'text-neutral-300'
              }`}
            >
              {likes_count}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            //onPress={() => onComment?.(id)}
            activeOpacity={0.75}
            className="flex-row items-center px-3.5 py-1.5 rounded-full bg-neutral-950/70 border border-neutral-800"
            accessibilityLabel="View comments"
          >
            <Ionicons name="chatbubble-outline" size={16} color="#A3A3A3" />
            <Text className="ml-1.5 text-xs font-semibold text-neutral-300">
              {comments_count}
            </Text>
          </TouchableOpacity>
        </View>

        { /*onPressPost ? (
          <View className="flex-row items-center">
            <Text className="text-amber-400 text-xs font-medium mr-1">
              Read more
            </Text>
            <Ionicons name="chevron-forward" size={14} color="#FBBF24" />
          </View>
        ) : null */}
      </View>
    </TouchableOpacity>
  );
}