const Movie = require("../model/File.model")
const fs = require('fs')
const path = require("path");

exports.createMovie = (req,res)=>{
    try{
        
        const {moviename,genre,description,date,moviehr} = req.body

        const images = req?.files?.map((ele)=>{
            return ele.filename 
        })
        
        const movie = Movie.create({
            moviename, images:images,genre,description,date,moviehr
        })
        
        .then(()=>res.json({
            success: true,
            message: "movie added successfully",
            movie
        })).catch((err)=>res.json({
            success: false,
            message: err.message
        }))

//         console.log(req.body);
// console.log(req.files);

        // res.json(movie)

    }catch(err){
        res.json(err.message)
        console.log(err.message)
    }
}

exports.getMovie = async (req,res) =>{
    const records = await Movie.find()
    
    const updateRecords = records.map(ele=>{
        return {
            _id: ele._id,
            ...ele._doc,
            images : ele.images && ele.images.length > 0
            ? 
            ele.images.map(ele=> `${process.env.SERVER}/uploads/${ele}`)
            :
            [process.env.DUMMY_IMAGE_URL]
        }
    })

    res.json({
        success:true,
        records: updateRecords
    })
    
}


exports.deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.json({
        success: false,
        message: "ID is required",
      });
    }


    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    // delete all images from uploads folder
    if (movie.images && movie.images.length > 0) {
      movie.images.forEach((img) => {
        const imgPath = path.join(__dirname, "../uploads", img);

        if (fs.existsSync(imgPath)) {
          fs.unlinkSync(imgPath);
        }
      });
    }

    await Movie.findByIdAndDelete(id);

    res.json({ success: true, message: "Movie deleted successfully" });

  } catch (err) {
    res.json({ success: false, message: err.message });
  }


};

exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);

    if (!movie) {
      return res.json({ success: false, message: "Movie not found" });
    }

    // update image URLs
    const updatedMovie = {
      ...movie._doc,
      images: movie.images.map((img) => `${process.env.SERVER}/uploads/${img}`)
    };

    res.json({ success: true, movie: updatedMovie });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};



// exports.updateMovie = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const { moviename, genre, description, date, moviehr } = req.body;

//     const images = req.files?.map((ele) => ele.filename);

//     const updatedData = {
//       moviename,
//       genre,
//       description,
//       date,
//       moviehr,
//     };

//     // if user uploaded new images, replace
//     if (images && images.length > 0) {
//       updatedData.images = images;
//     }

//     const updatedMovie = await Movie.findByIdAndUpdate(id, updatedData, {
//       new: true,
//     });

//     if (!updatedMovie) {
//       return res.json({ success: false, message: "Movie not found" });
//     }

//     res.json({
//       success: true,
//       message: "Movie updated successfully",
//       movie: updatedMovie,
//     });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// };


exports.updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { moviename, genre, description, date, moviehr } = req.body;

    const newImages = req.files?.map((ele) => ele.filename);

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.json({ success: false, message: "Movie not found" });
    }

    if (newImages && newImages.length > 0) {
      movie.images.forEach((img) => {
        const imgPath = path.join(__dirname, "../uploads", img);
        if (fs.existsSync(imgPath)) {
          fs.unlinkSync(imgPath);
        }
      });
    }

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      {
        moviename,
        genre,
        description,
        date,
        moviehr,
        images: newImages && newImages.length > 0 ? newImages : movie.images,
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Movie updated successfully",
      movie: updatedMovie,
    });

  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
