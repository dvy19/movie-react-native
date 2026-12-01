import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../../../components/PostCard';
import { Post, PostResponse } from '@/models/CommModels';
import { AuthService } from '@/services/AuthService';
import { User } from '@/models/AuthModels';



interface MyPostSectionProps {
  posts: Post[];
  isLoading?: boolean;
  onLikePost?: (postId: string) => void;
  onCommentPost?: (postId: string) => void;
  onPressPost?: (post: Post) => void;
  onPressCreatePost?: () => void;
}

export function MyPostSection({
 
  isLoading = false,
  onLikePost,
  onCommentPost,
  onPressPost,
  onPressCreatePost,
}: MyPostSectionProps) {

    const[posts,setPosts]=useState<Post[]>()

    const getPosts=async()=>{
        try{

            const data=await AuthService.getMyPosts()

            setPosts(data)
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getPosts()
    } , [])

  return (

    <View className="mt-6">
      {/* Section Header */}
      <View className="flex-row items-center justify-between mb-3.5">
        <View className="flex-row items-center">
          <Text className="text-white text-lg font-bold tracking-tight">
            My Posts
          </Text>
          <View className="ml-2 px-2.5 py-0.5 rounded-full bg-neutral-900 border border-neutral-800">
            <Text className="text-amber-400 text-xs font-semibold">
              {posts?.length}
            </Text>
          </View>
        </View>

        {onPressCreatePost ? (
          <TouchableOpacity
            onPress={onPressCreatePost}
            activeOpacity={0.8}
            className="flex-row items-center px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40"
          >
            <Ionicons name="add" size={16} color="#FBBF24" />
            <Text className="text-amber-400 text-xs font-semibold ml-1">
              New Post
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Posts List / States */}
      {isLoading ? (
        <View className="py-12 items-center justify-center bg-neutral-900/50 border border-neutral-800/80 rounded-2xl">
          <ActivityIndicator size="small" color="#F59E0B" />
          <Text className="text-neutral-400 text-xs mt-2.5">
            Loading your posts...
          </Text>
        </View>
      ) : posts?.length === 0 ? (
        <View className="py-10 px-5 items-center justify-center bg-neutral-900/50 border border-neutral-800/80 rounded-2xl">
          <View className="w-11 h-11 rounded-full bg-amber-500/10 border border-amber-500/20 items-center justify-center mb-2.5">
            <Ionicons name="film-outline" size={22} color="#F59E0B" />
          </View>
          <Text className="text-white font-semibold text-sm">
            No posts yet
          </Text>
          <Text className="text-neutral-400 text-xs text-center mt-1 leading-4">
            Your movie reviews, theories, and stills will appear here once published.
          </Text>
          {onPressCreatePost ? (
            <TouchableOpacity
              onPress={onPressCreatePost}
              className="mt-4 bg-amber-500 px-4 py-2 rounded-full"
            >
              <Text className="text-neutral-950 font-bold text-xs">
                Create First Post
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : (
        posts?.map((item) => (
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
        ))
      )}
    </View>
  );
}

interface ProfileScreenProps {
 
  userPosts: Post[];
  isLoadingPosts?: boolean;
  onPressSettings?: () => void;
  onPressCreatePost?: () => void;
  onRefresh?: () => Promise<void> | void;
  onLikePost?: (postId: string) => void;
  onCommentPost?: (postId: string) => void;
  onPressPost?: (post: Post) => void;
}

export default function ProfileScree({
  userPosts,
  isLoadingPosts = false,
  onPressSettings,
  onPressCreatePost,
  onRefresh,
  onLikePost,
  onCommentPost,
  onPressPost,
}: ProfileScreenProps) {
  const [refreshing, setRefreshing] = useState(false);

  const[user,setUser]=useState<User | null>(null);

  const getProfile=async()=>{

    try{
        const data=await AuthService.getSelfProfile()

        setUser(data)
    }
     catch(err){
            console.log(err)
        }
    }


    useEffect(()=>{
        getProfile()
    } , [])
  

  const handleRefresh = async () => {
    if (!onRefresh) return;
    try {
      setRefreshing(true);
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  const avatarInitial = (user?.name || user?.mail || '?')
    .charAt(0)
    .toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Top Bar with Settings Button */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-800/80">
        <Text className="text-white text-xl font-bold tracking-tight">
          Profile
        </Text>

        <TouchableOpacity
          onPress={onPressSettings}
          activeOpacity={0.75}
          className="p-2 rounded-full bg-neutral-900 border border-neutral-800 active:bg-neutral-800"
          accessibilityLabel="Open settings"
        >
          <Ionicons name="settings-outline" size={20} color="#E5E5E5" />
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: 28 }}
        showsVerticalScrollIndicator={false}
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
      >
        {/* User Profile Card */}
        <View className="bg-neutral-900 border border-neutral-800/90 rounded-2xl p-4">
          <View className="flex-row items-center">
            {user?.profile ? (
              <Image
                source={{ uri: user?.profile.uri}}
                className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-amber-500/50"
                resizeMode="cover"
              />
            ) : (
              <View className="w-16 h-16 rounded-full bg-amber-500/15 border-2 border-amber-500/50 items-center justify-center">
                <Text className="text-amber-400 font-bold text-2xl">
                  {avatarInitial}
                </Text>
              </View>
            )}

            <View className="ml-4 flex-1 min-w-0">
              <Text
                numberOfLines={1}
                className="text-white text-lg font-bold tracking-tight"
              >
                {user?.name}
              </Text>
              <Text
                numberOfLines={1}
                className="text-neutral-400 text-sm mt-0.5"
              >
                {user?.mail}
              </Text>
            </View>
          </View>

          
            <Text className="text-neutral-300 text-sm leading-5 mt-3.5 pt-3.5 border-t border-neutral-800/80">
              User Bio Here
            </Text>
        
        </View>

        {/* User's Posts Section */}
        <MyPostSection
          posts={userPosts}
          isLoading={isLoadingPosts}
          onLikePost={onLikePost}
          onCommentPost={onCommentPost}
          onPressPost={onPressPost}
          onPressCreatePost={onPressCreatePost}
        />
      </ScrollView>
    </SafeAreaView>
  );
}