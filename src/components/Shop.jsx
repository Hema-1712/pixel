
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/p1.webp';
import image2 from '../assets/images/p2.webp';
import image3 from '../assets/images/p3.webp';
import image4 from '../assets/images/p4.webp';
import image5 from '../assets/images/p5.webp';
import image6 from '../assets/images/p6.webp';
import image7 from '../assets/images/p7.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const products = [
    {
      title: "Canon BG R20 Battery Strip",
      img: image1,
      price: "$2499",
      category: "Accessory"
    },
    {
      title: "  Canon Extender RF-1.4X",
      img: image2,
      price: "$1999",
      category: "Accessory"
    },
    {
      title: "Canon Stero Microphone DM E-100",
      img: image3,
      price: "$1799",
      category: "Accessory"
    },
    {
      title: "Rode Wireless",
      img: image4,
      price: "$1299",
      category: "Lens"
    },
    {
      title: "Canon Tripod Grip",
      img: image5,
      price: "$1499",
      category: "Lens"
    },
    {
      title: " Canon Extender RF 2X",
      img: image6,
      price: "From $99",
      category: "Accessory"
    },
     {
      title: "Canon Extender EF 2X ",
      img: image7,
      price: "From $99",
      category: "Accessory"
    }
  ];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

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

 

  
    <div className="container py-5">
      <h1 className="text-center text-light mb-4">Shop Accessories</h1>

      {/* Search + Filter */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Lens">Lenses</option>
            <option value="Accessory">Accessories</option>
          </select>
        </div>
      </div>

      {/* Product Cards */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.img}
                  className="img-fluid"
                  alt={product.title}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="text-muted mb-2">{product.price}</p>
                  <button className="btn btn-primary mt-auto">Add to Cart</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No products found.</p>
        )}
      </div>
    </div>
 
<div className="mt-5 p-4 text-light">
  <h5>Customer Support</h5>
  <p className="mb-1">📞 Phone: +91 9442482810</p>
  <p className="mb-1">✉️ Email: support@pixelpro.com</p>
  <p>⏰ Available: Mon–Sat | 9 AM – 7 PM</p>
</div>

{/* Newsletter Section */}
<div className="container py-5 text-center">
  <h3 className="mb-3 text-light">Stay Updated</h3>
  <p className="text-light">
    Subscribe for deals, tips, and the latest camera gear updates.
  </p>
  <div className="d-flex justify-content-center">
    <input
      type="email"
      className="form-control w-50 me-2"
      placeholder="Enter your email"
    />
    <button className="btn btn-primary">Subscribe</button>
  </div>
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
  
  export default Shop;
  