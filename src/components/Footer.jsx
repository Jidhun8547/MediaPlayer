import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <div style={{height:'auto'}} className="container mt-5 w-100">
        <div className="d-flex justify-content-between">
          {/* Company Info - 4 units */}
          <div style={{width:'40%'}} className="">
            <h3 className="text-xl font-bold mb-4"><i className="fa-solid fa-music text-primary "></i>  <span className='ms-2 text-primary ' style={{fontFamily:'Dancing Script ',fontSize:'2.5rem '}}> Video songs Player</span></h3>
            <p className="text-gray-400">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates maiores quos facilis nemo qui, animi exercitationem consequuntur debitis distinctio dolore quasi, vel nisi magnam expedita atque. Sint incidunt ipsum maxime..
            </p>
          </div>

          {/* Quick Links - 2 units */}
          <div className="d-flex flex-column">
            <h3 className="text-primary font-bold mb-4" style={{fontFamily:'Dancing Script ',fontSize:'2.5rem '}}>Links</h3>
            
              <Link to={'/'} style={{textDecoration:'none',color:'white'}}>Landing page</Link>
              <Link to={'/home'} style={{textDecoration:'none',color:'white'}}>Home</Link>
              <Link to={'/history'} style={{textDecoration:'none',color:'white'}}>History</Link>
              <Link to={'/about'} style={{textDecoration:'none',color:'white'}}>About Us</Link>
            
          </div>

         

          {/* Newsletter/Contact - 4 units */}
          <div className="md:col-span-4">
            <h3 className="text-primary font-bold mb-4" style={{fontFamily:'Dancing Script ',fontSize:'2.5rem '}}>Contact Us</h3>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter for updates</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-800 text-white px-4 py-2 rounded focus:outline-none w-full"
              />
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">
                Subscribe
              </button>
            </div>

             {/* Social Links - 2 units */}
          <div className="d-flex flex-column mt-4">
            
            <div className="d-flex justify-content-between">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-facebook fa-2x"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-twitter fa-2x"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-instagram fa-2x"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-youtube fa-2x"></i>
              </a>
            </div>
          </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="d-flex justify-content-center">
          <p>&copy; {new Date().getFullYear()} Video Player. All rights reserved.</p>
        </div>
      </div>
    </>
  )
}

export default Footer