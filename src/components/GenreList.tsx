import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';import GenreCard from './GenreCard';
import { Genre } from '@/models/MovieModels';
import { movieService } from '@/services/movieService';

export function GenreList() {

    const [genre,setGenre]=useState<Genre[]>()

    const getGenre=async()=>{

        try{

            const data=await movieService.getGenre()

            setGenre(data.genres.slice(0,6))
            //console.log(data)
        }
        catch(err){
            console.log(genre)
        }


    }

    useEffect(()=>{
        getGenre()
    }, [])
  return (


    <FlatList
      data={genre}
      keyExtractor={(item) => String(item.id)}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      ItemSeparatorComponent={() => <View className="w-2.5" />}
      renderItem={({ item }) => (
        <GenreCard
          id={item.id}
          name={item.name}
          // isSelected={selectedGenreId === item.id}
          // onPress={onSelectGenre}
        />
      )}

      ListFooterComponent={
       
          <TouchableOpacity
            //onPress={() => setShowAll((prev) => !prev)}
            activeOpacity={0.85}
            className="ml-2.5 flex-row items-center justify-center px-4 py-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/10"
          >
            <Text className="text-sm font-semibold tracking-wide text-amber-400">
             View More 
            </Text>
          </TouchableOpacity>
      }
      
    />
  );
}

export default GenreList;