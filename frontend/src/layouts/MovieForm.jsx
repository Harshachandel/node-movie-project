// MovieForm.jsx - Netflix-Style Movie Admin Dashboard
import React, { useState, useCallback, useEffect } from "react";
import "../App.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const MovieForm = () => {

  // const [movieData, setMovieData] = useState(null);
  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm()
  async function onSubmit(data) {

    const formData = new FormData();
    formData.append('moviename', data.moviename)
    formData.append('genre', data.genre)
    formData.append('description', data.description)
    formData.append('date', data.date)
    formData.append('moviehr', data.moviehr)

    for (let i = 0; i < data.images.length; i++) {
      formData.append("images", data.images[i]);
    }

    // const res = await axios.post('http://localhost:8000/api/movie',formData, { headers: { "Content-Type": "multipart/form-data" } })

    try {
       let res ;


      if (id) {
         res = await axios.patch(`http://localhost:8000/api/movie/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

      } else {
         res = await axios.post("http://localhost:8000/api/movie", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

      }
      
      reset({
      moviename: "",
      genre: "",
      description: "",
      date: "",
      moviehr: "",
      images: []
    });

     // ✔️ NOW TOAST WILL WORK
      // toast.success(res.data.message);
      console.log("API Response:", res.data);
      toast.success(res?.data?.message);
      // toast.success("Movie saved successfully!");


    } catch (err) {
      console.log(err);
      toast.error("Something went wrong!");

    }



  }


  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:8000/api/movie/${id}`)

        .then(res => {
          // setMovieData(res.data.movie);
          reset({
            moviename: res.data.movie.moviename,
            genre: res.data.movie.genre,
            description: res.data.movie.description,
            // date: res.data.movie.date, //2024-02-05T00:00:00.000Z
            date: res.data.movie.date ? res.data.movie.date.split("T")[0] : "",
            moviehr: res.data.movie.moviehr,
          });
        })
        .catch(err => console.log(err));
    }
  }, [id]);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        <div className="page-header">
          <div className="header-content">
            <div className="header-icon">🎥</div>
            <div>
              {/* <h1 className="page-title">{id ? "Update Movie" : "Add Movie"}</h1> */}
              {/* <h1 className="page-title">Add Movie</h1> */}
              <h1 className="page-title">{id ? "Update Movie" : "Add Movie"}</h1>
              <p className="page-subtitle">Add new title to streaming catalog</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">1,247</span>
              <span className="stat-label">Movies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">+12%</span>
              <span className="stat-label">This month</span>
            </div>
          </div>
        </div>

        <div className="content-card">
          <form className="movie-form" onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data" method="POST">
            <div className="form-section">
              <h3 className="section-title">Movie Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <span className="required">*</span>Title
                  </label>
                  <input
                    id="movie-name"
                    type="text"
                    placeholder="Enter movie title"
                    className={`form-input`}
                    // defaultValue={movieData?.moviename || ""}
                    {...register("moviename", { required: true })}
                  />
                  {/* {errors.name && <div className="error-text">{errors.name.message}</div>} */}
                </div>
                <div className="form-group">
                  <label className="form-label">
                    <span className="required">*</span>Genre
                  </label>
                  <select
                    id="movie-genre"
                    className="form-input"
                    // defaultValue={movieData?.genre || ""}
                    {...register("genre", { required: true })}
                  >
                    <option value="">Select genre</option>

                    {/* {gener.map((item) => (
                      <option key={item.id} value={item.gener}>
                        {item.gener}
                      </option>
                    ))} */}
                    <option value="Comdey">Comdey</option>
                    <option value="Action">Action</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                  </select>

                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">Poster Image</h3>
              <div className="form-group full-width">
                <label className="form-label">
                  <span className="required">*</span>Image URL (TMDB recommended)
                </label>
                <div className="image-input-container">
                  <input
                    id="movie-poster"
                    type="file"
                    placeholder="https://image.tmdb.org/t/p/w500/..."
                    className={`form-input image-input`}
                    multiple
                    accept="image/*"
                    {...register("images")}
                  />

                  <div className="image-hint">TMDB format recommended</div>
                </div>
                {/* {errors.movieImg && <div className="error-text">{errors.movieImg.message}</div>} */}

              </div>
            </div>




            <div className="form-section">
              <h3 className="section-title">Description</h3>
              <div className="form-group full-width">
                <label className="form-label">
                  <span className="required">*</span>Description (Movie Type recommended)
                </label>
                <div className="image-input-container">
                  <textarea
                    id="movie-poster"
                    // type="url"
                    placeholder="description of movie..."
                    // className={`form-input image-input ${errors.description ? 'error' : ''}`}
                    className={`form-input image-input `}
                    {...register("description", { required: "Description is required" })}

                  />

                  <div className="image-hint">Movie Type recommended</div>
                </div>
                {/* {errors.movieImg && <div className="error-text">{errors.movieImg.message}</div>} */}

              </div>
            </div>


            <div className="form-section">
              <h3 className="section-title">Additional Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <span className="required">*</span>Release Date
                  </label>
                  <input
                    id="release-date"
                    type="date"
                    className={`form-input `}
                    {...register("date", { required: "Release date is required" })}
                  />
                  {/* {errors.movieDate && <div className="error-text">{errors.movieDate.message}</div>} */}
                </div>
                <div className="form-group">
                  <label className="form-label">Runtime</label>
                  <input
                    id="movie-runtime"
                    type="number"
                    placeholder="120"
                    min="1"
                    max="600"
                    className="form-input"
                    {...register("moviehr", { required: "Movie runtime is required" })}
                  />
                  <div className="input-helper">Minutes</div>
                </div>
              </div>
            </div>

            <div className="form-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  reset();
                }}
              
              >
                Reset Form
              </button>
              <button
                type="submit"
                
                className={`btn btn-primary`}
             
              >
              {id ? "Update Movie" : "Add Movie"}
                
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MovieForm;
