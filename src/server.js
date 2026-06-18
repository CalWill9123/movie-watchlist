import axios from 'axios'



const baseUrl = 'http://localhost:3001/api/movies'

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = (newMovie) => {
  const request = axios.post(baseUrl, newMovie)
  return request.then(response => response.data)
}

const update = (id, updatedMovie) => {
  const request = axios.put(`${baseUrl}/${id}`, updatedMovie)
  return request.then(response => response.data)
}

const remove = (id) => axios.delete(`${baseUrl}/${id}`)

export default { getAll, create, update, remove }
