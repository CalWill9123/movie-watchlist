# React + Node.js Reference Sheet

---
---

# WEB DEV FUNDAMENTALS

Things every developer should know regardless of what they're building.

---

## How the Web Works
A browser sends a **request** to a server. The server sends back a **response**.

```
Browser → request → Server → response → Browser
```

Every time you visit a URL, load an image, or submit a form — that's a request/response cycle.

---

## HTTP Methods
How you tell the server what you want to do.

| Method | Meaning         |
|--------|-----------------|
| GET    | Fetch data      |
| POST   | Send/create data|
| PUT    | Update data     |
| DELETE | Remove data     |

---

## Status Codes
Numbers the server sends back to tell you what happened.

| Code | Meaning       |
|------|---------------|
| 200  | OK            |
| 201  | Created       |
| 204  | No Content    |
| 400  | Bad Request   |
| 401  | Unauthorized  |
| 403  | Forbidden     |
| 404  | Not Found     |
| 500  | Server Error  |

---

## Frontend vs Backend
Two separate sides of every web app.

| | Frontend | Backend |
|---|---|---|
| What | What the user sees | Server logic and data |
| Language | HTML, CSS, JavaScript | Node.js, Python, etc. |
| Runs in | Browser | Server |
| Your tools | React, Vite | Express, MongoDB |

---

## DNS & URLs
A URL is just a human-readable address that points to a server IP.

```
https://moviewatchbycal.fly.dev/api/movies
  │        │                      │
protocol  domain               path/route
```

- **Protocol** — `https` means encrypted, `http` means not
- **Domain** — the address of the server
- **Path** — which route on that server to hit

---

## Ports
Your computer has thousands of ports — each one is a separate door a service can listen on.

| Port | Common use            |
|------|-----------------------|
| 80   | HTTP (web)            |
| 443  | HTTPS (secure web)    |
| 3001 | Your Express server   |
| 5173 | Vite dev server       |
| 27017| MongoDB               |

In production you use port 80/443 (standard web ports). In dev you use custom ports like 3001.

---

## localhost vs 0.0.0.0
- **localhost / 127.0.0.1** — only accepts connections from your own machine
- **0.0.0.0** — accepts connections from anywhere (required for deployment)

```js
app.listen(PORT, '0.0.0.0')  // use this for deployment
```

---

## Environment Variables
Values that change between environments (dev vs production). Never hardcode secrets.

```
# .env — local only, never commit
MONGODB_URI=mongodb+srv://...
API_KEY=abc123
PORT=3001
```

```js
process.env.MONGODB_URI   // read it in your code
process.env.API_KEY
process.env.PORT
```

On hosting platforms (Fly.io, Render) you set these as "secrets" instead of a `.env` file.

---

## Git Basics
Version control — tracks every change you make to your code.

```
git init                   // start tracking a project
git add filename           // stage a file
git add .                  // stage all changes
git commit -m "message"    // save a snapshot
git push                   // send to GitHub
git pull                   // get latest from GitHub
```

---

## .gitignore
Tells Git which files to never track. Always ignore these:

```
node_modules    // huge, reinstalled with npm install
.env            // contains your passwords
dist            // built files, regenerated with npm run build
```

---
---

# PART 1 — React Basics

---

## 1. Component Structure
**What it is:** A function that takes props and returns JSX. Every piece of UI is a component.

```js
const ComponentName = ({ prop1, prop2 }) => {
  return (
    <div>
      <h1>{prop1}</h1>
      <p>{prop2}</p>
    </div>
  )
}

export default ComponentName
```

---

## 2. Import / Export
**What it is:** How files share code with each other. You must explicitly export and import everything.

```js
// default export — one per file
export default ComponentName
import ComponentName from './ComponentName'

// named export — can have multiple
export const myFunc = () => {}
import { myFunc } from './myFile'
```

---

## 3. Props
**What it is:** Data passed from parent to child. Child can read it, never change it. One direction only.

```js
// parent
<Component value={data} onAction={handlerFn} />

// child
const Component = ({ value, onAction }) => {
  return <div>{value}</div>
}
```

---

## 4. useState
**What it is:** Stores a value in the component. When updated, the component re-renders.

```js
import { useState } from 'react'

const [value, setValue] = useState('')       // string
const [items, setItems] = useState([])       // array
const [show, setShow] = useState(false)      // boolean
const [count, setCount] = useState(0)        // number
```

---

## 5. Controlled Input
**What it is:** An input whose value is controlled by React state. `value` and `onChange` must always be paired.

```js
const [input, setInput] = useState('')

<input
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Type here"
/>
```

---

## 6. Form Submission
**What it is:** Handling a form submit without the page reloading. Always call `e.preventDefault()` first.

```js
const handleSubmit = (e) => {
  e.preventDefault()
  // use your state values here
}

<form onSubmit={handleSubmit}>
  <button type="submit">Submit</button>
</form>
```

---

## 7. Event Handlers
**What it is:** Functions that run when the user does something. Pass a reference, never call it directly.

```js
// correct — runs on click
<button onClick={() => handleDelete(item.id)}>Delete</button>

// wrong — runs immediately on render
<button onClick={handleDelete(item.id)}>Delete</button>
```

---

## 8. Conditional Rendering
**What it is:** Showing or hiding UI based on a condition.

```js
// ternary — one thing OR another
{isWatched ? 'Watched' : 'Not watched'}

// && — only show if true
{errorMessage && <p>{errorMessage}</p>}
```

---

## 9. Template Literals
**What it is:** Strings with embedded variables. Use backticks, not quotes.

```js
const name = 'value'
console.log(`Label: ${name}`)
window.alert(`${name} already exists`)
```

---

## 10. Ternary Operator
**What it is:** A one-line if/else that returns a value.

```js
// condition ? if true : if false
const label = isActive ? 'Active' : 'Inactive'
```

---
---

# PART 2 — Data, Effects & Services

---

## 11. Rendering a List
**What it is:** Turning an array into JSX elements. Always use `key` with the item's id.

```js
{items.map(item =>
  <Component key={item.id} item={item} />
)}
```

---

## 12. Adding to an Array
**What it is:** Creating a new array with an item added. Never mutate state directly.

```js
setItems([...items, newItem])
```

---

## 13. Filtering an Array
**What it is:** Returning only items that match a condition.

```js
const visible = items.filter(item => showAll || item.active)

// toggle
setShowAll(!showAll)
```

---

## 14. Duplicate Check
**What it is:** Searching the array before adding to prevent duplicates.

```js
const duplicate = items.find(i => i.name.toLowerCase() === newName.toLowerCase())
if (duplicate) {
  window.alert(`${newName} already exists`)
  return
}
```

---

## 15. Service Module
**What it is:** A separate file that holds all axios calls. App.jsx never talks to the server directly.

```js
// services/itemService.js
import axios from 'axios'

const baseUrl = '/api/items'

const getAll = () => axios.get(baseUrl).then(res => res.data)
const create = (item) => axios.post(baseUrl, item).then(res => res.data)
const update = (id, item) => axios.put(`${baseUrl}/${id}`, item).then(res => res.data)
const remove = (id) => axios.delete(`${baseUrl}/${id}`)

export default { getAll, create, update, remove }
```

---

## 16. useEffect + Service
**What it is:** Fetches data from the server once when the page loads. Empty array `[]` = run once only.

```js
import { useEffect } from 'react'

useEffect(() => {
  itemService
    .getAll()
    .then(data => setItems(data))
    .catch(error => console.error('Failed to load:', error))
}, [])
```

---

## 17. Error Handling
**What it is:** `.catch` runs if the server call fails. Always chain it so the app doesn't crash silently.

```js
itemService
  .create(newItem)
  .then(saved => setItems([...items, saved]))
  .catch(error => console.error('Failed:', error))
```

---

## 18. Deleting an Item
**What it is:** Handler lives in App.jsx where state is. Child just calls it with the id.

```js
// App.jsx
const handleDelete = (id) => {
  if (!window.confirm('Remove this item?')) return
  itemService
    .remove(id)
    .then(() => setItems(items.filter(i => i.id !== id)))
    .catch(error => console.error('Failed to delete:', error))
}

// pass down
<Component key={item.id} item={item} onDelete={handleDelete} />

// child button
<button onClick={() => onDelete(item.id)}>Delete</button>
```

---

## 19. Adding CSS
**What it is:** Two ways to style in React — CSS file with `className`, or inline styles as a JS object.

```js
// CSS file
import './App.css'
<div className="container">...</div>
```

```css
/* App.css */
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
```

```js
// Inline style — camelCase, not kebab-case
<p style={{ color: 'red', borderRadius: '4px' }}>Error</p>
```

---

## 20. Notification Component
**What it is:** A reusable component for showing timed success/error messages. Returns null when there's nothing to show.

```js
// Notification.jsx
const Notification = ({ message, type }) => {
  if (message === null) return null
  return <div className={type === 'error' ? 'error' : 'success'}>{message}</div>
}

export default Notification
```

```css
.success { color: green; background: #e0ffe0; border: 2px solid green; padding: 10px; border-radius: 4px; }
.error   { color: red;   background: #ffe0e0; border: 2px solid red;   padding: 10px; border-radius: 4px; }
```

```js
// App.jsx
const [notification, setNotification] = useState(null)
const [notifType, setNotifType] = useState('success')

const notify = (message, type = 'success') => {
  setNotification(message)
  setNotifType(type)
  setTimeout(() => setNotification(null), 3000)
}

// in JSX
<Notification message={notification} type={notifType} />
```

---
---

# PART 3 — Node.js Backend

**The big idea:** Part 2 used json-server as a fake backend. Part 3 you build the real backend yourself.

```
React (axios) ──► Your Express server ──► returns data
```

Run two terminals:
- `npm run dev` — React frontend (port 5173)
- `npm run dev:server` — Express backend (port 3001)

---

## 21. Raw Node.js HTTP Server
**What it is:** The built-in Node.js way to create a server. No install needed. FSO shows this first so you understand what Express wraps.

```js
import http from 'http'

const app = http.createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify(data))
})

app.listen(3001)
console.log('Server running on port 3001')
```

---

## 22. nodemon
**What it is:** Auto-restarts the server when you save `index.js`. Without it you'd restart manually every time.

```
npm run dev:server
```

---

## 23. Express Setup
**What it is:** A library that makes routing clean. Always put `express.json()` before your routes.

```js
import express from 'express'
import cors from 'cors'

const app = express()     // creates the app — everything hangs off this
app.use(cors())           // allows requests from other ports/domains
app.use(express.json())   // parses request body so request.body works

// routes go here

const PORT = process.env.PORT || 3001
app.listen(PORT)
console.log(`Server running on port ${PORT}`)
```

- `const app = express()` — creates your Express app, required for everything else
- `app.use(cors())` — without this the browser blocks cross-origin requests
- `app.use(express.json())` — without this `request.body` is undefined

---

## 24. REST Endpoints
**What it is:** A convention for structuring URLs and HTTP methods. Each method has one job.

| Method | Job             | Example              |
|--------|-----------------|----------------------|
| GET    | Fetch data      | GET /api/items       |
| POST   | Create item     | POST /api/items      |
| PUT    | Update item     | PUT /api/items/:id   |
| DELETE | Remove item     | DELETE /api/items/:id |

```js
app.get('/api/items', (request, response) => {
  response.json(items)
})

app.get('/api/items/:id', (request, response) => {
  const item = items.find(i => i.id === request.params.id)
  item ? response.json(item) : response.status(404).end()
})

app.delete('/api/items/:id', (request, response) => {
  items = items.filter(i => i.id !== request.params.id)
  response.status(204).end()
})
```

---

## 25. request.params vs request.body
**What it is:** Two places incoming data can come from.

```js
// params — from the URL: DELETE /api/items/3
request.params.id  // "3"

// body — data sent with the request: axios.post('/api/items', { name: 'thing' })
request.body.name  // "thing"
```

GET and DELETE use `params`. POST and PUT use `body`.

---

## 26. generateId
**What it is:** Finds the highest existing id and adds 1. Always returns a string to stay consistent with your data.

```js
const generateId = () => {
  const maxId = items.length > 0
    ? Math.max(...items.map(i => Number(i.id)))
    : 0
  return String(maxId + 1)
}
```

---

## 27. Validating the Request Body
**What it is:** Check that required fields exist before saving. The `return` stops the function immediately after the 400.

```js
app.post('/api/items', (request, response) => {
  const body = request.body

  if (!body.name) {
    return response.status(400).json({
      error: 'name missing'
    })
  }

  const item = {
    name: body.name,
    active: body.active || false,
    id: generateId(),
  }

  items = [...items, item]
  response.json(item)
})
```

---

## 28. Middleware
**What it is:** Code that runs on every request before it hits your route. `express.json()` is middleware.

```js
app.use(express.json())   // parses request body into a JS object
app.use(morgan('tiny'))   // logs every request to the terminal
```

Always register middleware before your routes.

---

## 29. HTTP Status Codes
**What it is:** Numbers you send back so the frontend knows what happened.

| Code | Meaning      | When                          |
|------|--------------|-------------------------------|
| 200  | OK           | Successful GET / PUT          |
| 201  | Created      | Successful POST               |
| 204  | No Content   | Successful DELETE             |
| 400  | Bad Request  | Missing or invalid data       |
| 404  | Not Found    | ID doesn't exist              |

```js
response.status(404).end()
response.status(400).json({ error: 'field missing' })
```

---

## 30. Postman — Testing Routes
**What it is:** A tool to send HTTP requests to your backend without needing the frontend.

**GET all:**
- Method: `GET` — URL: `http://localhost:3001/api/items` — Send

**POST new item:**
- Method: `POST` — URL: `http://localhost:3001/api/items`
- Body → raw → JSON
```json
{ "name": "Item Name", "active": false }
```

**DELETE:**
- Method: `DELETE` — URL: `http://localhost:3001/api/items/1` — Send (expect 204)

---

## 31. Vite Proxy
**What it is:** Forwards `/api` requests from the frontend to the backend in development. Avoids CORS errors.

```js
// vite.config.js
server: {
  proxy: {
    '/api': 'http://localhost:3001'
  }
}
```

This is why `server.js` uses `/api/items` not `http://localhost:3001/api/items`.

## 32. Serving the Frontend from Express (Production)
**What it is:** In production there's no Vite, no proxy. Express serves everything — the React app AND the API. You build the frontend into a `dist` folder and tell Express to serve it as static files.

```js
// index.js — add these imports at the top
import { fileURLToPath } from 'url'
import path from 'path'

// add this after middleware, before routes
const __dirname = path.dirname(fileURLToPath(import.meta.url))
app.use(express.static(path.join(__dirname, 'dist')))
```

---

## 33. Dev vs Production
**What it is:** The two environments your app runs in and how they differ.

| | Development | Production |
|---|---|---|
| Frontend | Vite on port 5173 | Built into `dist/` |
| Backend | Express on port 3001 | Express on one port |
| Proxy | Vite proxy forwards `/api` | Not needed — same server |
| Command | `npm run dev` + `npm run dev:server` | `npm start` |

---

## 34. Deploying to Fly.io
**What it is:** Hosting your app on the internet so anyone can visit it.

**Steps:**
```
# 1. install flyctl (Mac)
brew install flyctl

# 2. login
fly auth login

# 3. build the frontend first
npm run build

# 4. set up fly config (do once)
fly launch

# 5. deploy
fly deploy
```

**After any change:**
```
npm run build
fly deploy
```

**Important — listen on 0.0.0.0 for deployment:**
Fly.io requires your server to accept connections from outside, not just localhost.
```js
app.listen(PORT, '0.0.0.0')  // required for Fly.io — without this you get a 502
```

**Set environment variables on Fly:**
```
fly secrets set MONGODB_URI="your-connection-string"
```

---

# PART 3C — MongoDB

**The big idea:** Your data currently lives in a `let movies = []` array in `index.js`. Every time the server restarts, it resets. MongoDB is a database that stores data permanently so it survives restarts and deployments.

```
Before 3c:   React → Express → array in memory (resets on restart)
After 3c:    React → Express → MongoDB (persists forever)
```

---

## 35. mongoose.js — Practice Script
**What it is:** A standalone script for testing your MongoDB connection and saving documents. Not part of your main app — run it directly from the terminal to verify things work.

```js
import mongoose from 'mongoose'

if (process.argv.length < 3) {
  console.log('give a password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://<username>:${password}@cluster0.xxxxx.mongodb.net/?appName=Cluster0`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

// define the shape of your data
const itemSchema = new mongoose.Schema({
  title: String,
  rating: Number,
  watched: Boolean
})

// create a model — this becomes the collection in MongoDB
const Item = mongoose.model('Item', itemSchema)

// create and save one document
const item = new Item({
  title: 'The Conjuring',
  rating: 4,
  watched: true
})

item.save().then(() => {
  console.log('item saved')
  mongoose.connection.close()
})
```

**Run it:**
```
node mongoose.js yourpassword
```

---

## 36. Schema & Model
**What it is:** A schema defines the shape of your data. A model is what you use to create, read, update, and delete documents in MongoDB.

```js
// schema — defines what fields exist and their types
const itemSchema = new mongoose.Schema({
  title: String,
  rating: Number,
  watched: Boolean
})

// model — gives you methods to interact with the database
// first arg = collection name (MongoDB pluralizes it automatically → 'items')
const Item = mongoose.model('Item', itemSchema)
```

---

## 37. MongoDB Atlas Setup
**What it is:** The cloud-hosted MongoDB service. Your database lives here, not on your computer.

**Steps:**
1. Create account at mongodb.com
2. Create a free cluster
3. Database Access → create a user with a password
4. Network Access → allow access from anywhere (0.0.0.0/0)
5. Connect → get your connection string

**Connection string format:**
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?appName=Cluster0
```

---

## 38. .env File (Environment Variables)
**What it is:** A file that stores sensitive values like passwords and API keys. Never commit this to GitHub — add it to `.gitignore` immediately.

```
# .env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?appName=Cluster0
```

```
# .gitignore — add this line
.env
```

Install dotenv to read it in your code:
```
npm install dotenv
```

```js
// index.js — import at the top, then use process.env
import 'dotenv/config'

mongoose.connect(process.env.MONGODB_URI)
```

---

## 39. Connecting index.js to MongoDB
**What it is:** Replacing the hardcoded array in `index.js` with a real MongoDB connection. After this, data persists even when the server restarts.

```js
import mongoose from 'mongoose'
import 'dotenv/config'

mongoose.set('strictQuery', false)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('connected to MongoDB'))
  .catch(error => console.error('error connecting:', error.message))
```

---

## 40. toJSON Transform
**What it is:** MongoDB stores documents with `_id` and `__v` fields. This transform cleans them up so your frontend receives a normal `id` instead.
Without this, your frontend gets `_id: "64abc..."` instead of `id: "64abc..."` and React won't match them correctly.

```js
movieSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()  // create id from _id
    delete returnedObject._id                           // remove _id
    delete returnedObject.__v                           // remove version field
  }
})
```

---

## 41. MongoDB Route Methods
**What it is:** Replace your old array operations with these MongoDB model methods. No more manual `generateId` — MongoDB handles IDs automatically.

```js
// GET all — find({}) means "find everything"
Movie.find({}).then(movies => response.json(movies))

// GET one by id
Movie.findById(request.params.id).then(movie => response.json(movie))

// POST — create and save a new document
const movie = new Movie({ title: body.title, rating: body.rating })
movie.save().then(savedMovie => response.json(savedMovie))

// DELETE
Movie.findByIdAndDelete(request.params.id).then(() => response.status(204).end())
```

---
---

# EXTRAS — Modern JS Patterns

---

## 32. Optional Chaining (?.)
**What it is:** Safely access nested properties. Returns `undefined` instead of crashing if something is null.

```js
item?.genre?.toLowerCase()
```

---

## 33. Nullish Coalescing (??)
**What it is:** Fallback value only when something is `null` or `undefined`. Unlike `||`, won't override `0` or `false`.

```js
const rating = item.rating ?? 'No rating'
```

---

## 34. Object Shorthand
**What it is:** When the variable name matches the key name, you can skip the repetition.

```js
const title = 'Inception'
const rating = 9

const movie = { title, rating }   // same as { title: title, rating: rating }
```

---

## 35. Spread Operator
**What it is:** Copies arrays or objects. Use to add items or merge without mutating.

```js
const newArray = [...items, newItem]
const updated = { ...item, watched: true }
```

---

## 36. Array Methods
**What it is:** Built-in methods for working with arrays beyond map and filter.

```js
items.find(i => i.id === '3')          // first match or undefined
items.some(i => i.active)              // true if ANY match
items.every(i => i.active)             // true if ALL match
items.reduce((sum, i) => sum + i.rating, 0)  // collapse to single value
```

---

## 37. async/await
**What it is:** Cleaner syntax for promises. Same as `.then()` but easier to read.

```js
const fetchItems = async () => {
  try {
    const data = await itemService.getAll()
    setItems(data)
  } catch (error) {
    console.error('Failed:', error)
  }
}
```

---

## 38. Destructuring
**What it is:** Pull values out of objects or arrays into their own variables.

```js
const { title, rating } = movie
const [items, setItems] = useState([])
const Component = ({ title, rating }) => { ... }
```

---

## 39. console.log Debugging
**What it is:** Quick tricks to make debugging faster and clearer.

```js
console.log('items:', items)                    // label it
console.log(JSON.stringify(item, null, 2))      // full object structure
console.log({ title, rating, watched })         // multiple values at once
```
