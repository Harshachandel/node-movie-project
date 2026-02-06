const { createMovie, getMovie, deleteMovie, getMovieById, updateMovie } = require('../controller/File.controller')
const upload = require('../middleware/upload')

const app = require('express')()

app.post('/',upload.array('images',4),createMovie)
app.get('/',getMovie)
app.delete('/:id',deleteMovie)
app.get('/:id', getMovieById);
app.patch('/:id', upload.array('images', 4), updateMovie)


module.exports = app

