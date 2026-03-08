import "../App.css"

function Moviecard({movie}){
  return (
   <div className="movie-card">


<h2>{movie.Title}</h2>
<h3>{movie.Year}</h3>
<img src={movie.Poster} width="120"/>

</div>
  )
}

export default Moviecard