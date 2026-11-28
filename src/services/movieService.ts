import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { MovieGenres, PopularMovieResponse } from "@/models/MovieModels";
import { tokenStorage } from "./tokenStorage";

export const movieService={

    getGenre:async():Promise<MovieGenres>=>{

        const token=await tokenStorage.getAccessToken()

        const data=await api.get(endpoints.GET_GENRES ,
            {
                headers:{
                    Authorization: `Bearer ${token}`
                },
            }
        )

        return data.data
    },


    getMovies:async() : Promise<PopularMovieResponse>=>{

        const data=await api.get(endpoints.GET_POPULAR_MOVIE)

        return data.data
    }
}