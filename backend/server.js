const express = require('express') 

require('dotenv').config()
require('./config/db')()

const app = express()
const cors = require('cors')
app.use(cors())

const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use('/uploads', express.static('uploads'))


// routes
const movieRoutes = require('./routes/File.routes')
app.use('/api/movie', movieRoutes)

app.get('/',(_,res)=>{
    res.send('Server is Ruuning')
})

app.listen(PORT,()=>console.log(`http://localhost:${PORT}`))
