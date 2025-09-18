import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    
      <nav className=" text-white test navbar navbar-expand-lg fixed-top py-4">
  <div className="container-fluid">
    <Link className="navbar-brand text-white fw-bold fs-2" to="">Start Framework</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item text-white ">
          <NavLink className={(x)=>x.isActive?"nav-link test2 rounded-3 nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2 " :"nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2"} aria-current="page" to="about">About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={(x)=>x.isActive?"nav-link test2 rounded-3  nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2" :"nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2"} aria-current="page" to="portfolio">Portfolio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={(x)=>x.isActive?"nav-link test2 rounded-3  nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2" :"nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2"} aria-current="page" to="contact">Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
  
  )
}
