import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView  , TouchableOpacity} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaFrame } from 'react-native-safe-area-context';
import { Survey } from '@/models/CommModels';
import { commService } from '@/services/commService';
import SurveyCard from '@/components/SurveyCard';

import {GenreList} from '@/components/GenreList';
import { Ionicons } from "@expo/vector-icons";

import MovieList from '@/components/MovieList';
import storageService from '@/services/storageService';

export default function Home() {

    const[survey,setSurvey]=useState<Survey>()

    const [useCountryPref, setUseCountryPref] = useState(false);

    const[country,setCountry]=useState("")

    const getCountry=async()=>{
      

        const c=await storageService.getCountry()

        console.log(c)

        setCountry(c)
    }

    useEffect(()=>{
      getCountry()
    } , [])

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

        <TouchableOpacity
          //onPress={handleFabPress}
          activeOpacity={0.85}
          accessibilityLabel="Add new item"
          style={{
            shadowColor: "#f59e0b",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.35,
            shadowRadius: 8,
            elevation: 8,
          }}
          className="absolute bottom-6 right-5 w-14 h-14 rounded-full bg-amber-500 items-center justify-center"
        >
          <Ionicons name="add" size={28} color="#0a0a0a" />
        </TouchableOpacity>

        <View className="mb-6 -mx-4">
          <GenreList />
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