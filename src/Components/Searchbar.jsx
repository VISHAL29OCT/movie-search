import React from 'react'
import "../App.css"

function Searchbar({search,setSearch,searchMovies}){
    return (
        <>
        <input className='search' type='text' placeholder="Search movie..." value={search}
onChange={(e)=>setSearch(e.target.value)} onKeyDown={(e)=>{if(e.key==="Enter"){searchMovies()}}}
/>

<button onClick={searchMovies} className='searchbtn'>
Search
</button>

        </>
    )

}
export default Searchbar