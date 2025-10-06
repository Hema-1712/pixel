
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/f1.webp';
import image6 from '../assets/images/f2.webp';
import image7 from '../assets/images/f3.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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
      {/* Carousel */}
      <div id="manualCarousel" className="carousel slide mt-4 mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100" alt="Slide 3" />
          </div>
          <div className="carousel-item">
            <img src={image4} className="d-block w-100" alt="Slide 4" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
        </div>
      </div>
 <div className="container py-5">
        <h2 className="text-center text-light mb-4">Welcome to Our  Pixelpro</h2>
        <p className="text-center text-light">
          From professionals to beginners, we provide top-quality gear for every
          creator. Discover a wide range of cameras, lenses, lighting, and more
          from the biggest brands in the industry.
        </p>
      </div>

      {/* Featured Products Section */}
      <div className="container py-5">
        <h3 className="text-center text-light mb-4">Featured Products</h3>
        <div className="row">
          {[image5, image6, image7].map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100">
                <img
                  src={item}
                  className="img-fluid"
                  alt="Camera"
                />
                <div className="card-body">
                  <h5 className="card-title">Camera Models</h5>
                  <p className="card-text">
                    High-quality performance and stunning image clarity.
                  </p>
                  <Link to="/shop" className="btn btn-outline-primary">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <div className=" py-5">
        <div className="container">
          <h3 className="text-center text-light mb-4">Why Shop With Us?</h3>
          <div className="row">
            {[
              { title: "Top Brands", text: "Get the latest gear from trusted names." },
              {
                title: "Repairs & Rentals",
                text: "We offer expert repair and rental services.",
              },
              {
                title: "Expert Guidance",
                text: "Our team helps you make the right choice.",
              },
            ].map((service, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card text-center p-4 h-100">
                  <h5>{service.title}</h5>
                  <p className="mt-2">{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brands Section */}
<div className="bg-warning text-light py-5">
  <div className="container text-center">
    <h3 className="mb-4">Top Brands We Offer</h3>
    <div className="row justify-content-center">
      {["Canon", "Nikon", "Sony", "Fujifilm", "Panasonic"].map((brand, idx) => (
        <div className="col-4 col-md-2 mb-3" key={idx}>
          <h5>{brand}</h5>
        </div>
      ))}
    </div>
  </div>
</div>

{/* Testimonials Section */}
<div className="text-light py-5">
  <div className="container">
    <h3 className="text-cente text-light mb-4">What Our Customers Say</h3>
    <div className="row">
      {[
        { name: "John Carter", text: "Excellent service! Got the best deal on my Canon DSLR." },
        { name: "Sophia Lee", text: "Amazing guidance and quality gear. Highly recommended!" },
        { name: "Michael Smith", text: "Fast delivery and friendly support team." }
      ].map((review, index) => (
        <div className="col-md-4 mb-4" key={index}>
          <div className="card p-3 h-100">
            <p>"{review.text}"</p>
            <h6 className="mt-auto text-end">- {review.name}</h6>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>
<div className="row text-center mt-5">
  <div className="col-md-4 mb-3">
    <h6 className='text-light'>Shipping Policy</h6>
    <p className="text-light">Learn about delivery times and charges.</p>
  </div>
  <div className="col-md-4 mb-3">
    <h6 className='text-light'>Return & Refund</h6>
    <p className="text-light">Understand how returns and exchanges work.</p>
  </div>
  <div className="col-md-4 mb-3">
    <h6 className='text-light'>Warranty & Service</h6>
    <p className="text-light">Find warranty details and service info.</p>
  </div>
</div>

      {/* CTA Section */}
      <div className="text-center text-light py-5">
        <h2 className='text-light'>Need Help Choosing the Right Camera?</h2>
        <p className="mb-3 text-light">Talk to our experts for personalized guidance.</p>
        <Link to ="/contact" className="btn btn-success">Contact Us</Link>
      </div>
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
  
  export default Home;
  