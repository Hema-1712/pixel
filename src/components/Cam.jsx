
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/f1.webp';
import image2 from '../assets/images/f2.webp';
import image3 from '../assets/images/f3.webp';
import image4 from '../assets/images/f4.webp';
import image5 from '../assets/images/f5.webp';
import image6 from '../assets/images/f6.webp';
import image7 from '../assets/images/f7.webp';
import image8 from '../assets/images/f8.webp';
import image9 from '../assets/images/f9.webp';
import image10 from '../assets/images/f10.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Cam() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const products = [
    {
      title: "Canon EOS R8",
      img: image1,
      price: "$2499",
      category: "Camera"
    },
    {
      title: "Canon Eos R5",
      img: image2,
      price: "$1999",
      category: "Camera"
    },
    {
      title: "Canon Eos R6",
      img: image3,
      price: "$1799",
      category: "Camera"
    },
    {
      title: "Canon powershot v10",
      img: image4,
      price: "$1299",
      category: "camera"
    },
    {
      title: "Canon Eos R",
      img: image5,
      price: "$1499",
      category: "camera"
    },
    {
      title: "Canon Eos G7",
      img: image6,
      price: "From $1899",
      category: "camera"
    },
    {
      title: "Canon RF 100-600mm",
      img: image7,
      price: "$6499",
      category: "Lens"
    },{
      title: "Canon RF- 16mm",
      img: image8,
      price: "$1499",
      category: "Lens"
    },{
      title: "Canon EF-85mm",
      img: image9,
      price: "$2499",
      category: "Lens"
    },{
      title: "Canon RF-600m",
      img: image10,
      price: "$8499",
      category: "Lens"
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const faqData = [
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept credit/debit cards, PayPal, UPI, and bank transfers. Cash on delivery may be available in select regions."
    },
    {
      question: "Do you offer product warranties?",
      answer:
        "Yes, all our cameras and lenses come with a manufacturer’s warranty. Warranty period varies by brand and product."
    },
    {
      question: "Can I return or exchange a product?",
      answer:
        "We offer a 7-day return/exchange policy for unused items in original packaging. Customized or special-order products may not be eligible."
    },
    {
      question: "Do you provide rentals?",
      answer:
        "Yes! We offer rentals on selected cameras, lenses, and accessories. Contact us for availability and rental plans."
    },
    {
      question: "How long does delivery take?",
      answer:
        "Standard delivery takes 3-7 business days depending on your location. Express shipping is available for an additional fee."
    }
  ];

 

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
      <h1 className="text-center text-light mb-4">Shop Cameras & Lens</h1>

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
            <option value="Camera">Cameras</option>
            <option value="Lens">Lenses</option>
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
 
    <div className="container py-5">
      <h1 className="text-center text-light mb-4">Frequently Asked Questions</h1>
      <div className="accordion" id="faqAccordion">
        {faqData.map((item, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded={index === 0 ? "true" : "false"}
                aria-controls={`collapse${index}`}
              >
                {item.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{item.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
<div className="text-center mt-5 mb-5">
  <h5 className='text-light'>Still have questions?</h5>
  <p className="text-light">Our support team is here to assist you.</p>
  <Link to="/contact" className="btn btn-primary">Contact Support</Link>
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
  
  export default Cam;
  