import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import GenreCard from './GenreCard';
import { Genre } from '@/models/MovieModels';
import { movieService } from '@/services/movieService';

export function GenreList() {

    const [genre,setGenre]=useState<Genre[]>()

    const getGenre=async()=>{

        try{

            const data=await movieService.getGenre()

            setGenre(data.genres)
        }
        catch(err){
            console.log(genre)
        }


    }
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
          //isSelected={selectedGenreId === item.id}
          //onPress={onSelectGenre}
        />
      )}
    />
  );
}

export default GenreList;