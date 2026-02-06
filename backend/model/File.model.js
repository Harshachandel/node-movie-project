const { Schema, model } = require("mongoose");

const movieSchema = new Schema({
    moviename: String,
    genre: String,
    description:String,
    images: {
        type: [String],
        required:false
    },
    date: Date,
    moviehr: Number
},{timestamps:true})

const Movie = model("Movie",movieSchema)

module.exports = Movie
