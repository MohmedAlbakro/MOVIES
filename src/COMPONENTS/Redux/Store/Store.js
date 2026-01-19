import {createStore,applyMiddleware} from 'redux'
import thunk from 'redux-thunk';
import { moviesReducer } from './../Reducers/MoviesReducer';

 export const moviesStore = createStore(moviesReducer,applyMiddleware(thunk))

