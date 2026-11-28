import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView  , TouchableOpacity} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaFrame } from 'react-native-safe-area-context';
import { Survey } from '@/models/CommModels';
import { commService } from '@/services/commService';
import SurveyCard from '@/components/SurveyCard';

import {GenreList} from '@/components/GenreList';

import MovieList from '@/components/MovieList';

export default function Home() {

    const[survey,setSurvey]=useState<Survey>()

    const [useCountryPref, setUseCountryPref] = useState(false);

    const getSurvey=async()=>{

        try{
            const data=await commService.getSurvey()

            setSurvey(data.data[0] ?? null);

            console.log(data.data[0]);
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getSurvey()
    } , [])

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-neutral-950">
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        className="px-4"
      >
        

        {/* Surveys Section Slot */}
        <View className="mb-6">
        
          {survey && (
            <SurveyCard
                title={survey.title}
                movie={survey.movie}
                movie_image={survey.movie_image}
                start_date={survey.start_date}
                end_date={survey.end_date}
            />
            )}
         

        </View>

        <View className="mb-6 -mx-4">
          <GenreList />
        </View>

            {/* Apply Country Preference Button Row */

            /* we can also use the React Native Switch here*/
            
            }
            <View className="mb-6">
                <TouchableOpacity
                  onPress={() => setUseCountryPref((prev) => !prev)}
                  activeOpacity={0.85}
                  className="flex-row items-center justify-between px-4 py-3 rounded-2xl border border-neutral-800 bg-neutral-900"
                >
                  <Text className="text-sm font-semibold text-neutral-100">
                    Apply Country Preference
                  </Text>

                  {/* Toggle Track + Knob */}
                  <View
                    className={`w-12 h-7 rounded-full p-1 justify-center ${
                      useCountryPref ? 'bg-amber-500 items-end' : 'bg-neutral-700 items-start'
                    }`}
                  >
                    <View className="w-5 h-5 rounded-full bg-white shadow" />
                  </View>
                </TouchableOpacity>
            </View>

        {/* Movies / Feed Section Slot */}
        <View className="mb-6">
          <Text className="text-neutral-300 text-base font-semibold mb-3">
            Trending & Discussions
          </Text>
          <MovieList></MovieList>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}