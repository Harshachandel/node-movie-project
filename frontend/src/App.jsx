import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import MovieForm from './layouts/MovieForm';
import MovieList from './layouts/MovieList';
// import MovieSingleView from './layouts/MoiveSingleView';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import MovieNavbar from './layouts/MovieNavbar';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



import 'bootstrap/dist/css/bootstrap.min.css' 

const App = () => {
  return (
    <>
      <Router>
        <MovieNavbar/>
        <Routes>
          

          
            
            <Route path='/' element={<MovieForm/>}/>
            <Route path='/moiveView' element={<MovieList/>}/>
            <Route path="/edit/:id" element={<MovieForm />} />

            {/* <Route path='/:id' element={<MovieForm/>}/> 
            <Route path='/movieSingleView' element={<MovieSingleView/>}/>
            <Route path='/movieSingleView/:id' element={<MovieSingleView/>}/> */}
            
           
          
        </Routes>

      </Router>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        style={{ zIndex: 99999 }}
      />

      
    </>
  )
}

export default App