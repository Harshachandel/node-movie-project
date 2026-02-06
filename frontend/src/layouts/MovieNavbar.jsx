import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../App.css";
// import {auth} from "../firebase";
// import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";

const MovieNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

 

  return (
    <nav className="movie-navbar">
      <div className="nav-container">
        <h2 className="nav-logo">🎬 MovieHub</h2>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>

  {/* ⭐ USER LOGGED IN = SHOW ALL LINKS */}
  {/* {isAuth && ( */}
    <>
      <li>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Add Movie</NavLink>
      </li>

      <li>
        <NavLink to="/moiveView" onClick={() => setMenuOpen(false)}>Movie List</NavLink>
      </li>

      {/* <li>
        <NavLink to="/moiveCategory" onClick={() => setMenuOpen(false)}>Genre Category</NavLink>
      </li> */}

      {/* <li>
        <NavLink to="/movieSingleView" onClick={() => setMenuOpen(false)}>Single View</NavLink>
      </li> */}

      {/* <li>
        <a onClick={logOut}>Log-out</a>
      </li> */}
    </>
  {/* )} */}

</ul>



     
      </div>
    </nav>
  );
};

export default MovieNavbar;
