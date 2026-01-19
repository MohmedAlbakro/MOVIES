import {ALLMOVIES,BaseURL} from '../Types/MovieType'
import axios from 'axios'


export const getMovie = () => {
    return async (dispatch) => {
        const res = await axios.get(BaseURL)
        dispatch({ type: ALLMOVIES, data: res.data.results, pages: res.data.total_pages })
    }
}

export const searchMovie = (word) => {
    return async (dispatch) => {
        const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=60391660bba68f1213d97bfe8cb62d16&query=${word}&language=en-US&page=1`)
        dispatch({ type: ALLMOVIES, data: res.data.results, pages: res.data.total_pages })
    }
}

export const getPageMovie = (page) => {
    return async (dispatch) => {
        const res = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=60391660bba68f1213d97bfe8cb62d16&page=${page}&language=ar`)
        dispatch({ type: ALLMOVIES, data: res.data.results, pages: res.data.total_pages })
    }
}




