import mongoose from 'mongoose'

if (process.argv.length < 3) {
  console.log('give a password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://calvinwilliams4621_db_user:${password}@cluster0.idifwlu.mongodb.net/?appName=Cluster0`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

const movieSchema = new mongoose.Schema({
  title: String,
  rating: Number,
  watched: Boolean
})

const Movie = mongoose.model('Movie', movieSchema)

const movie = new Movie({
  title: 'The Conjuring',
  rating: 4,
  watched: true
})

movie.save().then(() => {
  console.log('movie saved')
  mongoose.connection.close()
})
