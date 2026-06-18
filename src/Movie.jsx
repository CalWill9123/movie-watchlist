const Movie = ({ movie, onDelete }) => {
  return (
    <div>
      <h2>{movie.title}</h2>
      <div>Rating: {movie.rating}</div>
      <div>Watched: {movie.watched ? 'Yes' : 'No'}</div>
      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </div>
  )
}

export default Movie
