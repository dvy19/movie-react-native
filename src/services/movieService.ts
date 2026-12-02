import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { MovieDetails, MovieGenres, PopularMovieResponse } from "@/models/MovieModels";
import { tokenStorage } from "./tokenStorage";
import { filterCSSAndStyleProperties } from "react-native-reanimated/lib/typescript/css/utils";
import { Header } from "expo-router/build/react-navigation/index.js";
import { PopularMovie } from "@/models/MovieModels";


interface MovieFilterParams {
    page?: number;
    language?: string;
    sort_by?: string;
    with_original_language?: string | null;
    with_origin_country?: string | null;
    include_adult?: boolean | string;
    primary_release_year?: number | null;
    "primary_release_date.gte"?: string | null;
    "primary_release_date.lte"?: string | null;
}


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
    },

   
    filterMovies :async ({
            page = 1,
            language = "en-US",
            sort_by = "popularity.desc",
            with_original_language = null,
            with_origin_country = null,
            include_adult = false,
            primary_release_year = null ,
            "primary_release_date.gte": releaseDateGte = null,
            "primary_release_date.lte": releaseDateLte = null,
    } : MovieFilterParams): Promise<PopularMovieResponse> => {

            const token = await tokenStorage.getAccessToken();

            
            /*
            const params: Record<string, string | number | boolean> = {
                page,
                language,
                sort_by,
                include_adult,
            };

            if (with_original_language) {
                params.with_original_language = with_original_language;
            }
            if (with_origin_country) {
                params.with_origin_country = with_origin_country;
            }
            if (primary_release_year !== null && primary_release_year !== undefined) {
                params.primary_release_year = primary_release_year;
            }
            if (releaseDateGte) {
                params["primary_release_date.gte"] = releaseDateGte;
            }
            if (releaseDateLte) {
                params["primary_release_date.lte"] = releaseDateLte;
            }
                */

            const response = await api.get<PopularMovieResponse>(endpoints.FILTER_MOVIES, {
                headers: {
                Authorization: `Bearer ${token}`,
                },
                
                params: {
                        page,
                        language,
                        sort_by,
                        with_original_language: with_original_language ?? undefined,
                        with_origin_country: with_origin_country ?? undefined,
                        include_adult,
                        primary_release_year: primary_release_year ?? undefined,
                        "primary_release_date.gte": releaseDateGte ?? undefined,
                        "primary_release_date.lte": releaseDateLte ?? undefined,
                    },
                });

            return response.data;
        },

        searchMovie: async (query: string, page: number = 1): Promise<PopularMovieResponse> => {
            
            const movie = await api.get(endpoints.SEARCH_MOVIE, {
                params: {
                    query,
                    page
                }
            });

            return movie.data;
        },
       getMovieDetails: async (movie_id: string): Promise<MovieDetails> => {
            const token = await tokenStorage.getAccessToken();
            
            try{
                console.log("BASE URL:", api.defaults.baseURL);
                console.log("ENDPOINT:", endpoints.GET_MOVIE_DETAILS(movie_id));

                const response = await api.get(
                    endpoints.GET_MOVIE_DETAILS(movie_id),
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        }
                    }
                );

                return response.data;
            }
            catch (err: any) {
                console.log("STATUS:", err.response?.status);
                console.log("REQUEST URL:", err.config?.baseURL, err.config?.url);
                console.log("RESPONSE:", err.response?.data);

                return err
            }
        }

}