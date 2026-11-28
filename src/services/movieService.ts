import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { MovieGenres } from "@/models/MovieModels";

export const movieService={

    getGenre:async():Promise<MovieGenres>=>{

        const data=await api.get(endpoints.GET_GENRES)

        return data.data
    }
}