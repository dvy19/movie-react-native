

export const endpoints={

    REGISTER : "accounts/register/",
    LOGIN : "accounts/login/",
    CREATE_PROFILE :"accounts/create-user/",

    GET_SURVEY:"accounts/surveys/create/",

    GET_GENRES:'movies/get-genre/',

    GET_POPULAR_MOVIE:"movies/popular/",

    FILTER_MOVIES:"movies/filter-movies/",

    CREATE_POST:"movies/posts",

    GET_SELF_PROFILE:"accounts/get-self-profile/",

    GET_MY_POST:"movies/posts/me/",

    SEARCH_MOVIE:"movies/search/",

    GET_MOVIE_DETAILS: (movie_id: string) => `/movies/movies/${movie_id}/`

}