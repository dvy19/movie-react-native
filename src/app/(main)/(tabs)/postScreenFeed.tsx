import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../../../components/PostCard';
import { Post } from '@/models/CommModels';
import { commService } from '@/services/commService';

interface PostScreenFeedProps {
  posts: Post[];
  isLoading?: boolean;
  onRefresh?: () => Promise<void> | void;
  onPressCreatePost?: () => void;
  onLikePost?: (postId: string) => void;
  onCommentPost?: (postId: string) => void;
  onPressPost?: (post: Post) => void;
  onEndReached?: () => void;
  isFetchingMore?: boolean;
}

const FILTER_CATEGORIES = [
  'All',
  'Discussion',
  'Review',
  'Theory',
  'News',
  'Recommendation',
];

export default function PostScreenFeed({

  isLoading = false,
  onRefresh,
  onPressCreatePost,
  onLikePost,
  onCommentPost,
  onPressPost,
  onEndReached,
  isFetchingMore = false,
}: PostScreenFeedProps) {

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const[allPosts,setAllPosts]=useState<Post[]>()

  const handleRefresh = useCallback(async () => {
    if (!onRefresh) return;
    try {
      setRefreshing(true);
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  }, [onRefresh]);

  const getPosts=async()=>{

    try{

        const data=await commService.getAllPosts()

        setAllPosts(data.data)
    }
    catch(err){
        console.log(err)
    }
  }

  useEffect(()=>{
        getPosts()
  } , [])

  const filteredPosts =
    selectedCategory === 'All'
      ? allPosts
      : allPosts?.filter(
          (item) =>
            item.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  const renderCategoryBar = () => (
    <View className="mb-4">
      <FlatList
        data={FILTER_CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item;
          return (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item)}
              activeOpacity={0.75}
              className={`mr-2 px-3.5 py-1.5 rounded-full border ${
                isSelected
                  ? 'bg-amber-500 border-amber-500'
                  : 'bg-neutral-900 border-neutral-800'
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  isSelected ? 'text-neutral-950' : 'text-neutral-400'
                }`}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );

  const renderEmptyState = () => {
    if (isLoading) {
      return (
        <View className="py-20 items-center justify-center">
          <ActivityIndicator size="large" color="#F59E0B" />
          <Text className="text-neutral-400 text-sm mt-3">
            Loading community posts...
          </Text>
        </View>
      );
    }

    return (
      <View className="py-16 px-6 items-center justify-center bg-neutral-900/50 border border-neutral-800/80 rounded-2xl mt-2">
        <View className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 items-center justify-center mb-3">
          <Ionicons name="film-outline" size={24} color="#F59E0B" />
        </View>
        <Text className="text-white font-bold text-base text-center">
          No posts yet
        </Text>
        <Text className="text-neutral-400 text-xs text-center mt-1 leading-5">
          {selectedCategory === 'All'
            ? 'Be the first to share a movie review, theory, or recommendation.'
            : `No posts found under "${selectedCategory}".`}
        </Text>
        {onPressCreatePost ? (
          <TouchableOpacity
            onPress={onPressCreatePost}
            className="mt-4 bg-amber-500 px-4 py-2 rounded-full"
          >
            <Text className="text-neutral-950 font-bold text-xs">
              Create Post
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    );
  };

  const renderFooter = () => {
    if (!isFetchingMore) return <View className="h-6" />;
    return (
      <View className="py-4 items-center justify-center">
        <ActivityIndicator size="small" color="#F59E0B" />
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Top Feed Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-800/80">
        <View className="flex-row items-center">
          <Ionicons name="videocam" size={22} color="#F59E0B" />
          <Text className="text-white text-xl font-bold tracking-tight ml-2">
            CineClub Feed
          </Text>
        </View>

        {onPressCreatePost ? (
          <TouchableOpacity
            onPress={onPressCreatePost}
            activeOpacity={0.8}
            className="flex-row items-center bg-amber-500 px-3.5 py-1.5 rounded-full"
            accessibilityLabel="Create new post"
          >
            <Ionicons name="add" size={18} color="#0A0A0A" />
            <Text className="text-neutral-950 font-bold text-xs ml-1">
              New Post
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Vertical Scrollable Feed */}
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            title={item.title}
            content={item.content}
            category={item.category}
            image={item.image}
            likes_count={item.likes_count}
            comments_count={item.comments_count}
            id={item.id}
            user={item.user}
          />
        )}
        ListHeaderComponent={renderCategoryBar}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#F59E0B"
              colors={['#F59E0B']}
            />
          ) : undefined
        }
      />
    </SafeAreaView>
  );
}