import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

interface AddPostScreenProps {
  onClose?: () => void;
  onSubmitPost?: (postData: {
    title: string;
    content: string;
    imageUri: string | null;
    category?: string;
  }) => Promise<void> | void;
}

const POST_TAGS = ['Discussion', 'Review', 'Theory', 'News', 'Recommendation'];

export default function AddPostScreen({
  onClose,
  onSubmitPost,
}: AddPostScreenProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTag, setSelectedTag] = useState('Discussion');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please allow access to your photo library to upload movie stills or posters.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.85,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const removeImage = () => {
    setImageUri(null);
  };

  const handlePublish = async () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a title for your movie post.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Missing Content', 'Share your thoughts, review, or theory before posting.');
      return;
    }

    try {
      setIsSubmitting(true);
      if (onSubmitPost) {
        await onSubmitPost({
          title: title.trim(),
          content: content.trim(),
          imageUri,
          category: selectedTag,
        });
      }
      // Reset fields on success
      setTitle('');
      setContent('');
      setImageUri(null);
    } catch (error) {
      Alert.alert('Error', 'Failed to publish post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = title.trim().length > 0 && content.trim().length > 0;

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Top Navigation Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-800/80">
          <TouchableOpacity
            onPress={onClose}
            className="p-2 rounded-full bg-neutral-900 active:bg-neutral-800"
            accessibilityLabel="Close screen"
          >
            <Ionicons name="close" size={22} color="#E5E5E5" />
          </TouchableOpacity>

          <Text className="text-white text-lg font-bold tracking-tight">
            New Movie Post
          </Text>

          <TouchableOpacity
            onPress={handlePublish}
            disabled={!isFormValid || isSubmitting}
            className={`px-4 py-2 rounded-full flex-row items-center ${
              isFormValid && !isSubmitting
                ? 'bg-amber-500 active:bg-amber-600'
                : 'bg-neutral-800 opacity-50'
            }`}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#0A0A0A" />
            ) : (
              <Text
                className={`font-bold text-sm ${
                  isFormValid ? 'text-neutral-950' : 'text-neutral-400'
                }`}
              >
                Post
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          className="flex-1 px-4 pt-4"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Category / Flair Selector */}
          <View className="mb-5">
            <Text className="text-neutral-400 text-xs font-semibold uppercase tracking-wider mb-2.5">
              Flair
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="flex-row"
            >
              {POST_TAGS.map((tag) => {
                const isSelected = selectedTag === tag;
                return (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => setSelectedTag(tag)}
                    className={`mr-2 px-3.5 py-1.5 rounded-full border ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500'
                        : 'bg-neutral-900 border-neutral-800'
                    }`}
                  >
                    <Text
                      className={`text-xs font-medium ${
                        isSelected ? 'text-amber-400' : 'text-neutral-400'
                      }`}
                    >
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Post Title Input */}
          <View className="mb-4">
            <View className="flex-row justify-between items-center mb-1.5">
              <Text className="text-neutral-300 text-sm font-semibold">
                Title
              </Text>
              <Text className="text-neutral-500 text-xs">
                {title.length}/120
              </Text>
            </View>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g., Dune: Part Two cinematography breakdown..."
              placeholderTextColor="#525252"
              maxLength={120}
              className="bg-neutral-900 text-white text-base font-semibold px-4 py-3.5 rounded-xl border border-neutral-800 focus:border-amber-500/70"
            />
          </View>

          {/* Post Body Content Input */}
          <View className="mb-5">
            <Text className="text-neutral-300 text-sm font-semibold mb-1.5">
              Thoughts & Details
            </Text>
            <TextInput
              value={content}
              onChangeText={setContent}
              placeholder="Write your review, hot take, fan theory, or scene analysis..."
              placeholderTextColor="#525252"
              multiline
              textAlignVertical="top"
              className="bg-neutral-900 text-neutral-100 text-base leading-6 px-4 py-3.5 rounded-xl border border-neutral-800 min-h-[160px] focus:border-amber-500/70"
            />
          </View>

          {/* Image Upload Section */}
          <View className="mb-10">
            <Text className="text-neutral-300 text-sm font-semibold mb-2">
              Poster or Scene Still (Optional)
            </Text>

            {imageUri ? (
              <View className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
                <Image
                  source={{ uri: imageUri }}
                  className="w-full h-52"
                  resizeMode="cover"
                />
                <TouchableOpacity
                  onPress={removeImage}
                  className="absolute top-3 right-3 bg-neutral-950/80 p-2 rounded-full border border-neutral-700"
                  accessibilityLabel="Remove uploaded image"
                >
                  <Ionicons name="trash-outline" size={18} color="#F87171" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={pickImage}
                  className="absolute bottom-3 right-3 bg-neutral-950/80 px-3 py-1.5 rounded-full border border-neutral-700 flex-row items-center"
                >
                  <Ionicons name="image-outline" size={14} color="#FBBF24" />
                  <Text className="text-amber-400 text-xs font-medium ml-1.5">
                    Change Image
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                onPress={pickImage}
                activeOpacity={0.75}
                className="border-2 border-dashed border-neutral-800 bg-neutral-900/60 rounded-2xl py-8 px-4 items-center justify-center active:border-amber-500/60"
              >
                <View className="w-12 h-12 rounded-full bg-amber-500/10 items-center justify-center mb-3 border border-amber-500/20">
                  <Ionicons name="film-outline" size={24} color="#F59E0B" />
                </View>
                <Text className="text-neutral-200 font-semibold text-sm">
                  Upload a photo from your phone
                </Text>
                <Text className="text-neutral-500 text-xs mt-1 text-center">
                  Add a movie poster, still, or theater ticket (16:9 recommended)
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}