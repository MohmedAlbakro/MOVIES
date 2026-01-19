import React,{ useEffect, useState } from "react";
import ReactPaginate from 'react-paginate';
import {useDispatch, useSelector } from 'react-redux';
import {getPageMovie} from './Redux/Actions/MoviesAction'

const Paginations = () => {

    const [pageCount, setpageCount] = useState(0)


    const dispatch = useDispatch();
    const pages = useSelector((state) => state.pageCount);

    useEffect(() => {
        setpageCount(pages)
    }, [])

    const handlePageClick = (data) => {
        dispatch(getPageMovie(data.selected + 1))
    }
    console.log("pageCount :" + pageCount);
    console.log("pages :"+pages);

    return(
        <>
      <ReactPaginate
        breakLabel="..."
        nextLabel="التالي >"
        onPageChange={handlePageClick}
        marginPagesDisplayed={2}
        pageRangeDisplayed={5}
        pageCount={pages}
        previousLabel="< السابق"
        containerClassName={"pagination justify-content-center"}
        pageClassName={"page-item"}
        pageLinkClassName={"page-link"}
        previousClassName={"page-item"}
        previousLinkClassName={"page-link"}
        nextClassName={"page-item"}
        nextLinkClassName={"page-link"}
        breakClassName={"page-item"}
        breakLinkClassName={"page-link"}
        activeClassName={"active"}
       
      />
        </>
    )
}
export default Paginations