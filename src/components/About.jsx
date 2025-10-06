
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import aimage from '../assets/images/a.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'khaki' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        PIXELPRO
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Accessories</Link>
        </li>
         <li className="nav-item mx-2">
          <Link to="/cam" className="nav-link text-black d-flex align-items-center">Camera</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
       
       
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

       

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div className="container mt-5 mb-5">
  <img src={aimage} className='img-fluid' alt="camerashop" style={{borderRadius:'12px'}} />
</div>
 <div className="container py-5">
      <h1 className="text-center text-light mb-4">About Us</h1>

      <p className="mb-4 text-light">
        Welcome to <strong>PIXELPR0</strong>, your trusted destination for cameras,
        accessories, and expert gear guidance. Whether you’re a professional photographer, content
        creator, hobbyist, or someone capturing memories for the first time, we’re here to help you
        shoot with confidence and creativity.
      </p>

      <h3 className="mt-4 text-light">Our Mission</h3>
      <p className='text-light'>
        To provide high-quality photography and videography equipment with expert support, honest
        guidance, and unbeatable value.
      </p>

      <h3 className="mt-4 text-light">Why Choose Us?</h3>
      <ul className="mt-2 list-unstyled text-light">
        <li>Latest Cameras & Lenses from Top Brands</li>
        <li>Wide Range of Accessories & Lighting Gear</li>
        <li>Repairs, Rentals & Trade-In Options</li>
        <li>Friendly Staff with Real Photography Knowledge</li>
        <li>Trusted by Professionals & Beginners Alike</li>
      </ul>

      <h3 className="mt-4 text-light">Our Journey</h3>
      <p className='text-light'>
        Founded with a passion for visual storytelling, our shop began as a small space for
        photography lovers. Today, we’ve grown into a full-service camera store, offering premium
        equipment, hands-on advice, and top-class customer support—while keeping the same personal
        touch.
      </p>

      <h3 className="mt-4 text-light">Our Promise</h3>
      <p className='text-light'>
        We don’t just sell cameras—we help you capture moments. From selecting your first DSLR to
        upgrading your mirrorless kit or choosing the perfect lens, our team will guide you every
        step of the way.
      </p>
    </div>
   {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               PIXELPRO
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Camera</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Return & Refund Policy</a></li>
              <li><a href="#" >Shipping Policy</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>Pixelpro &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  