
import './App.css'
import movieService from './server'
import Movie from './Movie'
import { useState, useEffect } from 'react'

const App = () => {
const [movies, setMovies] = useState([])
const [newMovie, setNewMovie] = useState('')
const [rating, setRating] = useState('')
const [watched, setWatched] = useState(false)

useEffect(() => {
 movieService.getAll()
 .then(movies => setMovies(movies))
 .catch(error => console.log(`${error} has just occured `))
}, [])

const addMovie = (e) => {
  e.preventDefault()
  const duplicate = movies.find(m => m.title.toLowerCase() === newMovie.toLowerCase())
  if (duplicate) {
    window.alert(`${newMovie} already exists in our list`)
    return
  }
  const movieObj = {
    title: newMovie,
    rating: rating,
    watched: watched 
  }

  movieService.create(movieObj)
    .then(savedMovie => setMovies([...movies, savedMovie]))
    .catch(error => console.error('Failed to create:', error))
  setNewMovie('')
  setRating('')
  setWatched(false)
}

const deleteMovie = (id) => {
  if (!window.confirm('Are you sure to remove this movie?')) return
  movieService
    .remove(id)
    .then(() => setMovies(movies.filter(m => m.id !== id)))
    .catch(error => console.error('Failed to delete:', error))
}

  return (
    <div>
      <h1>Movie Watchlist</h1>
      <form onSubmit={addMovie}>
        <input
          value={newMovie}
          onChange={(e) => setNewMovie(e.target.value)}
          placeholder="Movie title"
        />
        <input
          value={rating}
          onChange = {(e) => setRating(e.target.value)}
          placeholder="Rating"
        />
        <input type="checkbox" checked={watched} onChange={(e) => setWatched(e.target.checked)} />
        <button type="submit">Add Movie</button>
      </form>
      {movies.map(movie =>
        <Movie key={movie.id} movie={movie} onDelete={deleteMovie} />
      )}
    </div>
  )
}

export default App
