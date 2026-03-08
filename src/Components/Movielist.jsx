import React from 'react'
import Moviecard from './Moviecard'
import "../App.css"

function Movielist({movies}){
if(movies.length === 0){
   return <p className='found'>No movies found</p>}

   
   return( 
<div className='movie-list'>
{movies.map(movie=>(
    
   < Moviecard key={movie.imdbID} movie={movie}/>
   
)

)}

</div>

)

}

export default Movielist