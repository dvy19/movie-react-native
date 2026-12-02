import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MovieGridCard, { MovieItem } from '../../../components/MovieGridCard';
import { PopularMovie } from '@/models/MovieModels';
import { movieService } from '@/services/movieService';

interface MovieGridScreenProps {
  movies: MovieItem[];
  isLoading?: boolean;
  onRefresh?: () => Promise<void> | void;
  onPressMovie?: (movie: MovieItem) => void;
  onEndReached?: () => void;
  isFetchingMore?: boolean;
}

const LANGUAGE_OPTIONS = [
  { label: 'All Languages', value: 'all' },
  { label: 'English (EN)', value: 'en' },
  { label: 'Hindi (HI)', value: 'hi' },
  { label: 'Korean (KO)', value: 'ko' },
  { label: 'Japanese (JA)', value: 'ja' },
  { label: 'Spanish (ES)', value: 'es' },
  { label: 'French (FR)', value: 'fr' },
];

const ADULT_OPTIONS: { label: string; value: 'all' | 'non_adult' | 'adult' }[] = [
  { label: 'All Ratings', value: 'all' },
  { label: 'Non-Adult (PG/U)', value: 'non_adult' },
  { label: 'Adult (18+)', value: 'adult' },
];

const YEAR_OPTIONS = [
  'All Years',
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
];

type ActivePicker = 'language' | 'adult' | 'release_year' | null;

export default function MovieGridScreen({
 
  isLoading = false,
  onRefresh,
  onPressMovie,
  onEndReached,
  isFetchingMore = false,
}: MovieGridScreenProps) {

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedAdult, setSelectedAdult] = useState<'all' | 'non_adult' | 'adult'>('all');
  const [selectedYear, setSelectedYear] = useState<string | null>("All Years");
  const [activePicker, setActivePicker] = useState<ActivePicker>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    if (!onRefresh) return;
    try {
      setRefreshing(true);
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  }, [onRefresh]);

  const[movies,setMovies]=useState<PopularMovie[]>()

  const getMovies=async()=>{

    try{
        const data=await movieService.getMovies()
        setMovies(data.results)
    }
    catch(err){
        console.log(err)
    }
  }

  useEffect(()=>{
    getMovies()
  } , [])

  

    useEffect(() => {
        const getFilterMovies = async () => {
            try {
            const data = await movieService.filterMovies({
                with_original_language: selectedLanguage === 'all' ? undefined : selectedLanguage,
                primary_release_year: selectedYear === 'All Years' ? undefined : Number(selectedYear),
                include_adult: selectedAdult === 'adult',
            });

            setMovies(data.results);
            }
             catch (err) {
                console.log(err);
            }
        };

        getFilterMovies();
    }, [selectedLanguage, selectedYear, selectedAdult]);



  const searchMovie=async(searchQuery:string)=>{

    if (!searchQuery.trim()) return;

    try{
        const data=await movieService.searchMovie(searchQuery)

        setMovies(data.results)

    }
    catch(err){
        console.log(err)
    }
  }

  


    
      

      

  const hasActiveFilters =
    selectedLanguage !== 'all' ||
    selectedAdult !== 'all' ||
    selectedYear !== 'All Years' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedLanguage('all');
    setSelectedAdult('all');
    setSelectedYear('All Years');
  };

  const selectedLanguageLabel =
    LANGUAGE_OPTIONS.find((opt) => opt.value === selectedLanguage)?.label ||
    'Language';

  const selectedAdultLabel =
    ADULT_OPTIONS.find((opt) => opt.value === selectedAdult)?.label || 'Adult';

  const renderEmptyState = () => {
    if (isLoading) {
      return (
        <View className="py-20 items-center justify-center">
          <ActivityIndicator size="large" color="#F59E0B" />
          <Text className="text-neutral-400 text-sm mt-3">
            Loading movies...
          </Text>
        </View>
      );
    }

    return (
      <View className="py-16 px-6 items-center justify-center bg-neutral-900/50 border border-neutral-800/80 rounded-2xl mt-2">
        <View className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 items-center justify-center mb-3">
          <Ionicons name="search-outline" size={24} color="#F59E0B" />
        </View>
        <Text className="text-white font-bold text-base text-center">
          No movies found
        </Text>
        <Text className="text-neutral-400 text-xs text-center mt-1 leading-5">
          Try adjusting your search query or clearing active filters.
        </Text>
        {hasActiveFilters ? (
          <TouchableOpacity
            onPress={resetFilters}
            className="mt-4 bg-amber-500 px-4 py-2 rounded-full"
          >
            <Text className="text-neutral-950 font-bold text-xs">
              Reset Filters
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
      {/* Top Search Bar */}
      <View className="px-4 pt-3 pb-2.5 border-b border-neutral-800/80">
        <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2.5">
          <Ionicons name="search" size={18} color="#737373" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search movies by title..."
            placeholderTextColor="#525252"
            onSubmitEditing={() => searchMovie(searchQuery)}
            returnKeyType="search"
            className="flex-1 text-white text-sm ml-2.5"
          />
          {searchQuery.length > 0 ? (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close-circle" size={18} color="#737373" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Filter Row: Language, Adult, Release Year */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-3"
          contentContainerStyle={{ alignItems: 'center', gap: 8 }}
        >
          {/* Language Filter Pill */}
          <TouchableOpacity
            onPress={() => setActivePicker('language')}
            activeOpacity={0.75}
            className={`flex-row items-center px-3 py-1.5 rounded-full border ${
              selectedLanguage !== 'all'
                ? 'bg-amber-500/15 border-amber-500'
                : 'bg-neutral-900 border-neutral-800'
            }`}
          >
            <Ionicons
              name="language-outline"
              size={14}
              color={selectedLanguage !== 'all' ? '#FBBF24' : '#A3A3A3'}
            />
            <Text
              className={`text-xs font-semibold mx-1.5 ${
                selectedLanguage !== 'all' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {selectedLanguage === 'all' ? 'Language' : selectedLanguageLabel}
            </Text>
            <Ionicons
              name="chevron-down"
              size={13}
              color={selectedLanguage !== 'all' ? '#FBBF24' : '#737373'}
            />
          </TouchableOpacity>

          {/* Adult Filter Pill */}
          <TouchableOpacity
            onPress={() => setActivePicker('adult')}
            activeOpacity={0.75}
            className={`flex-row items-center px-3 py-1.5 rounded-full border ${
              selectedAdult !== 'all'
                ? 'bg-amber-500/15 border-amber-500'
                : 'bg-neutral-900 border-neutral-800'
            }`}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={14}
              color={selectedAdult !== 'all' ? '#FBBF24' : '#A3A3A3'}
            />
            <Text
              className={`text-xs font-semibold mx-1.5 ${
                selectedAdult !== 'all' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {selectedAdult === 'all' ? 'Adult' : selectedAdultLabel}
            </Text>
            <Ionicons
              name="chevron-down"
              size={13}
              color={selectedAdult !== 'all' ? '#FBBF24' : '#737373'}
            />
          </TouchableOpacity>

          {/* Release Year Filter Pill */}
          <TouchableOpacity
            onPress={() => setActivePicker('release_year')}
            activeOpacity={0.75}
            className={`flex-row items-center px-3 py-1.5 rounded-full border ${
              selectedYear !== 'All Years'
                ? 'bg-amber-500/15 border-amber-500'
                : 'bg-neutral-900 border-neutral-800'
            }`}
          >
            <Ionicons
              name="calendar-outline"
              size={14}
              color={selectedYear !== 'All Years' ? '#FBBF24' : '#A3A3A3'}
            />
            <Text
              className={`text-xs font-semibold mx-1.5 ${
                selectedYear !== 'All Years' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {selectedYear === 'All Years' ? 'Release Year' : selectedYear}
            </Text>
            <Ionicons
              name="chevron-down"
              size={13}
              color={selectedYear !== 'All Years' ? '#FBBF24' : '#737373'}
            />
          </TouchableOpacity>

          {/* Clear All Button */}
          {hasActiveFilters ? (
            <TouchableOpacity
              onPress={resetFilters}
              className="px-2.5 py-1.5 rounded-full bg-neutral-800/80"
            >
              <Text className="text-neutral-400 text-xs font-medium">
                Clear
              </Text>
            </TouchableOpacity>
          ) : null}
        </ScrollView>
      </View>

      {/* 2-Column Scrollable Movie Grid */}
      <FlatList
        data={movies}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 14,
          paddingBottom: 24,
          gap: 12,
        }}
        renderItem={({ item }) => (
          <View className="flex-1 max-w-[48.5%]">
            <MovieGridCard 
            title={item.title}
            id={item.id}
            backdrop_path={item.backdrop_path}
            release_date={item.release_date?.toString() ?? "" }
            original_language={item.original_language}
            popularity={item.popularity}
            adult={item.adult}

             />
          </View>
        )}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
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

      {/* Filter Selection Bottom Sheet Modal */}
      <Modal
        visible={activePicker !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setActivePicker(null)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setActivePicker(null)}
          className="flex-1 bg-black/70 justify-end"
        >
          <View
            onStartShouldSetResponder={() => true}
            className="bg-neutral-900 border-t border-neutral-800 rounded-t-3xl p-5 max-h-[65%]"
          >
            <View className="flex-row items-center justify-between pb-3 mb-2 border-b border-neutral-800">
              <Text className="text-white text-base font-bold">
                {activePicker === 'language'
                  ? 'Select Language'
                  : activePicker === 'adult'
                  ? 'Adult Content Filter'
                  : 'Select Release Year'}
              </Text>
              <TouchableOpacity onPress={() => setActivePicker(null)}>
                <Ionicons name="close" size={22} color="#A3A3A3" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {activePicker === 'language' &&
                LANGUAGE_OPTIONS.map((opt) => {
                  const active = selectedLanguage === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      onPress={() => {
                        setSelectedLanguage(opt.value);
                        setActivePicker(null);
                        //getFilterMovies(opt.value)
                      }}
                      className="flex-row items-center justify-between py-3.5 border-b border-neutral-800/60"
                    >
                      <Text
                        className={`text-sm ${
                          active
                            ? 'text-amber-400 font-bold'
                            : 'text-neutral-200'
                        }`}
                      >
                        {opt.label}
                      </Text>
                      {active ? (
                        <Ionicons name="checkmark" size={18} color="#FBBF24" />
                      ) : null}
                    </TouchableOpacity>
                  );
                })}

              {activePicker === 'adult' &&
                ADULT_OPTIONS.map((opt) => {
                  const active = selectedAdult === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      onPress={() => {
                        setSelectedAdult(opt.value);
                        setActivePicker(null);
                        //getFilterMovies(opt.value)

                      }}
                      className="flex-row items-center justify-between py-3.5 border-b border-neutral-800/60"
                    >
                      <Text
                        className={`text-sm ${
                          active
                            ? 'text-amber-400 font-bold'
                            : 'text-neutral-200'
                        }`}
                      >
                        {opt.label}
                      </Text>
                      {active ? (
                        <Ionicons name="checkmark" size={18} color="#FBBF24" />
                      ) : null}
                    </TouchableOpacity>
                  );
                })}

              {activePicker === 'release_year' &&
                YEAR_OPTIONS.map((year) => {
                  const active = selectedYear === year;
                  return (
                    <TouchableOpacity
                      key={year}
                      onPress={() => {
                        setSelectedYear(year);
                        setActivePicker(null);
                        //getFilterMovies(year)

                      }}
                      className="flex-row items-center justify-between py-3.5 border-b border-neutral-800/60"
                    >
                      <Text
                        className={`text-sm ${
                          active
                            ? 'text-amber-400 font-bold'
                            : 'text-neutral-200'
                        }`}
                      >
                        {year}
                      </Text>
                      {active ? (
                        <Ionicons name="checkmark" size={18} color="#FBBF24" />
                      ) : null}
                    </TouchableOpacity>
                  );
                })}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}