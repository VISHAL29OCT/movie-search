import { useState,useEffect } from 'react'
import './App.css'
import Searchbar from './Components/Searchbar';
import Movielist from './Components/Movielist';


function App() {
  const [movies, setMovies] = useState(()=>{
    const savedMovies = localStorage.getItem("movies")
    return savedMovies ? JSON.parse(savedMovies):[]
  });
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

 
  function searchMovies(){
    if(!search) return
setLoading(true)
fetch(`https://www.omdbapi.com/?apikey=de14dc2f&s=${search}`)
.then(res => res.json())
.then(data => {
setMovies(data.Search || [])
setLoading(false)
})
}

 useEffect(() => {
  localStorage.setItem("movies", JSON.stringify(movies))
}, [movies])


  return (
    <div>

<h1 className='heading'> New Movie Search</h1>
<Searchbar
search={search}
setSearch={setSearch}
searchMovies={searchMovies}
/>

{loading && <p>Loading...</p>}

<Movielist movies={movies} />


</div>
)

}

export default App
