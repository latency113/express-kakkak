const express = require('express')
const cors = require('cors')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
port = process.env.PORT || 3001

app.get('/', (req,res) => {
    res.send('Hello World!')
})
app.use(express.json());

app.use(cors())
const todoRoute = require('./routes/todoRoutes')

app.use('/api/todos',todoRoute)

app.listen(port,'0.0.0.0',()=> {
    console.log(`Server is running at http://localhost:${port}`)
})