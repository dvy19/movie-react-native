
export interface Genre{
    id:number,
    name:string
}

export interface MovieGenres{
    genres:Genre[]
}

export interface PopularMovie {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string | null;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
  //genreIds:number[]
}


export interface MovieDetails extends Omit<PopularMovie, "genre_ids"> {
    belongs_to_collection: {
        id: number;
        name: string;
        poster_path: string | null;
        backdrop_path: string | null;
    } | null;

    budget: number;
    genres: {
        id: number;
        name: string;
    }[];

    homepage: string | null;
    imdb_id: string | null;
    origin_country: string[];
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string | null;
    release_date: string;
    revenue: number;
    runtime: number | null;
    status: string;
    tagline: string | null;
    vote_average: number;
    vote_count: number;
}

export interface PopularMovieResponse {
  page: number;
  results: PopularMovie[];
  total_pages: number;
  total_results: number;
}