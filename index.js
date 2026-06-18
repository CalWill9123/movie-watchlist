import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import 'dotenv/config'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, 'dist')))

mongoose.set('strictQuery', false)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('connected to MongoDB'))
  .catch(error => console.error('error connecting to MongoDB:', error.message))

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  rating: Number,
  watched: Boolean
})

movieSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

const Movie = mongoose.model('Movie', movieSchema)


app.get('/api/movies', (request, response) => {
  Movie.find({}).then(movies => response.json(movies))
})

app.get('/api/movies/:id', (request, response) => {
  Movie.findById(request.params.id)
    .then(movie => {
      if (movie) {
        response.json(movie)
      } else {
        response.status(404).end()
      }
    })
    .catch(() => response.status(400).end())
})

app.post('/api/movies', (request, response) => {
  const body = request.body

  if (!body.title) {
    return response.status(400).json({ error: 'title missing' })
  }

  const movie = new Movie({
    title: body.title,
    genre: body.genre || '',
    rating: body.rating || 0,
    watched: body.watched || false
  })

  movie.save().then(savedMovie => response.json(savedMovie))
})

app.delete('/api/movies/:id', (request, response) => {
  Movie.findByIdAndDelete(request.params.id)
    .then(() => response.status(204).end())
    .catch(() => response.status(400).end())
})

const PORT = process.env.PORT || 3001
app.listen(PORT, '0.0.0.0')
console.log(`Server is running on port ${PORT}`)
