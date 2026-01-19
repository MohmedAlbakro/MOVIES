import React,{useState,useEffect} from "react";
import CardMovie from "./CardMovie";
import {InputGroup, Row } from "react-bootstrap";
import { useDispatch, useSelector } from 'react-redux';
import { getMovie } from "./Redux/Actions/MoviesAction";
import Paginations from './Pagination';


const MovieList = ({getPageMovies,pageCount}) => { 

    const [movie,setMovie] = useState('')
   
    const dispatch = useDispatch()
    const dataMovies = useSelector((state) => state.movies)
  
    useEffect (() => {
      console.log(pageCount);
     
      dispatch(getMovie())
    },[])
  
    useEffect(() => {
      setMovie(dataMovies)
    },[dataMovies])

    
    return (
        <>
         <Row  className="mt-3">
         {
            movie.length >= 1 ? (movie.map((mov) => {
                 return (
                    <CardMovie key={mov.id} mov={mov}/>
                 )
            })) : <h2> no films </h2>
         }

         {
             movie.length >= 1 ? (<Paginations getPageMovies={getPageMovies} pageCount={pageCount}/>) : null
         }
          
         </Row>
        </>
    )
}
export default MovieList