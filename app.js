const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const routes = require('./routes')
const {intializeDbAndServer} = require('./config/db')

const app = express()
const allowedOrigins = [
  'http://localhost:5000', // Local development
  'https://customer-management-gamma-seven.vercel.app', // Production domain
]

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: 'GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE',
};

app.use(cors(corsOptions))
app.use(express.json())


intializeDbAndServer()

app.use(helmet())
app.use(
  rateLimit({
    windowMs: 15 * 60  * 100,
    max: 100
  })
)

const appRoutes = require('./routes/index')

app.use(appRoutes)

app.use((err, request, response, next) => {
  console.error(err)
  response.status(500).json('Internal Server error')
})

const {PORT} = require('./config/env')
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})