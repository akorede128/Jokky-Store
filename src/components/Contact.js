import React from "react";
import "bootstrap/dist/css/bootstrap.css";
import { Link } from "react-router-dom";
import "../App.css";

const Contact = () => {
  return (
    <div className="container-fluid">

      {/* Nav Start */}
      <div className="row mb-5">
        <div className="col-md-12 col-sm-12 mt-4">
          <nav className="navbar navbar-expand-lg navbar-dark bg-primary p-2 fixed-top">
            <div className="container-fluid column-gap-4">
              <a className="navbar-brand mx-4 fs-2 navbar-brand-custom" href="#">
                JOKKY STORE
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div
                className="collapse navbar-collapse justify-content-md-center justify-content-lg-end"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav ms-auto my-2 mb-lg-0 navbar-nav-scroll navbar-nav-custom">
                  <li className="nav-item">
                    <Link className="nav-link active" to="/">
                      Home
                    </Link>
                  </li>
                                
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/Contact">
                      Contact
                    </Link>
                  </li>
                                
                  <li className="nav-item">
                    <Link className="nav-link active" to="/Ecommerce">
                      Shop
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" to="">
                      Cart
                    </Link>
                  </li>
                </ul>
                <form className="d-flex column-gap-4 mx-5" role="search">
                  <div>
                    <button type="button" className="btn btn-info">
                      Register
                    </button>
                  </div>
                  <div>
                    <button type="button" className="btn btn-danger">
                      Login
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </nav>
        </div>
      </div>
      {/* Nav End */}

      {/* Form Start */}
<div className="row g-4 my-3 mx-1">

  {/* Left Column */}
  <div className="col-12 col-lg-6 mb-1 mb-lg-0">
    <div className="p-3 bg-body-secondary rounded-4">
      <div className="mt-2">
        <input
          type="text"
          id="username"
          className="form-control"
          placeholder="Your Name"
        />
        <p className="text-danger" id="username_error"></p>
      </div>

      <div className="mt-2">
        <input
          type="email"
          id="useremail"
          className="form-control"
          placeholder="Your Email"
        />
        <p className="text-danger" id="useremail_error"></p>
      </div>

      <div className="mt-2">
        <input
          type="text"
          id="usersubject"
          className="form-control"
          placeholder="Subject"
        />
        <p className="text-danger" id="usersubject_error"></p>
      </div>

      <div className="mt-2">
        <textarea
          id="usertextarea"
          className="form-control"
          name="home_address"
          rows="6"
          cols="80"
          placeholder="Your Message"
        ></textarea>
        <p className="text-danger" id="usertextarea_error"></p>
      </div>

      <div className="mt-5">
        <button className="btn btn-primary w-100 p-2">Send Message</button>
      </div>
    </div>
  </div>

  {/* Right Column */}
  <div className="col-12 col-lg-6">
  <div className="p-3 bg-body-secondary rounded-4">

    {/* Email */}
    <div className="row p-3 mb-3 bg-body text-body mx-2 rounded-3 align-items-center">
      <div className="col-3 d-flex justify-content-center">
        <img src="/images/envelope.png" alt="envelope" className="w-50" />
      </div>
      <div className="col-9">
        <p className="fw-bold mb-1">Email Us</p>
        <span className="d-block">We'll respond within 24 hours</span>
        <span className="d-block">jokkystore@email.com</span>
      </div>
    </div>

    {/* Call */}
    <div className="row p-3 mb-3 bg-body text-body mx-2 rounded-3 align-items-center">
      <div className="col-3 d-flex justify-content-center">
        <img src="/images/telephone.png" alt="telephone" className="w-50" />
      </div>
      <div className="col-9">
        <p className="fw-bold mb-1">Call Us</p>
        <span className="d-block">Mon–Fri from 9am to 6pm</span>
        <span className="d-block">+234 813-781-4901</span>
      </div>
    </div>

    {/* Visit */}
    <div className="row p-3 bg-body text-body mx-2 rounded-3 align-items-center">
      <div className="col-3 d-flex justify-content-center">
        <img src="/images/place.png" alt="place" className="w-50" />
      </div>
      <div className="col-9">
        <p className="fw-bold mb-1">Visit Us</p>
        <span className="d-block">Come say hello at our office</span>
        <span className="d-block">No 7 Chief Onukwe Street, Lagos State, Nigeria.</span>
      </div>
    </div>

  </div>
</div>



</div>
{/* Form End */}


      {/* Footer Start */}
      <div className="row p-3 bg-primary text-white" id="footer">
        <div className="col mx-3">
          <div className="row">
            <div className="col-md-6 mt-3 mx-4">
              <h2 className="footer-title">JOKKY STORE</h2>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-12 col-md-3">
              <h5 className="mx-4">SOCIAL</h5>
              <ul className="footer-list">
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Twitter</li>
                <li>Youtube</li>
              </ul>
            </div>
            <div className="col-12 col-md-3">
              <h5 className="mx-4">PAGES</h5>
              <ul className="footer-list">
                <li>
                  <a href="index.html" className="footer-link">
                    Home
                  </a>
                </li>
                <li>
                  <a href="aboutus.html" className="footer-link">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="programs.html" className="footer-link">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="news.html" className="footer-link">
                    Contact-us
                  </a>
                </li>
                <li>
                  <a href="gallery.html" className="footer-link">
                    Cast
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-12 col-md-3">
              <h5 className="mx-4">PRODUCT</h5>
              <ul className="footer-list">
                <li>Electronics</li>
                <li>Jewelry</li>
                <li>Men’s clothing</li>
                <li>Women’s clothing</li>
              </ul>
            </div>
            <div className="col-12 col-md-3 footer-address">
              <h5>ADDRESS</h5>
              <span>Jokky Store, Lagos, Nigeria</span>
              <span>Zip code-09863</span>
              <span>+234 813-781-4901</span>
              <span>jokkystore@email.com</span>
              <span>
                Address: No 7 Chief onukwe street, Lagos State, Nigeria.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row column-gap-5 p-3 mb-2 bg-info text-dark">
        <div className="col-12 col-md-4">
          <h4>About Us</h4>
          <div className="mt-3">
            <span>
              At Jokky Store, we make online shopping easy, secure, and
              enjoyable. Whether you're looking for clothing, electronics,
              groceries, we've got a wide range of quality products at
              affordable prices.
            </span>
          </div>
          <div className="mt-2">
            <span>
              We’re committed to fast delivery, secure payment, and top-notch
              customer service. Your satisfaction is our priority, and we're
              always here to help.
            </span>
          </div>
        </div>
        <div className="col-12 col-md-4 mt-lg-5">
          <p className="mt-5 newsletter-text">Subscribe to newsletter</p>
          <div className="d-flex">
            <input
              className="form-control"
              type="email"
              placeholder="Your Email"
            />
            <button className="btn btn-success" type="submit">
              Subscribe
            </button>
          </div>
        </div>
        <div className="col-12 col-md-2 d-none d-lg-block">
          {["facebook", "instagram", "twitter", "youtube"].map((social) => (
            <div className="row" key={social}>
              <div className="col">
                <img
                  src={`images/${social}.png`}
                  alt={social}
                  className="img-fluid social-icon"
                />
              </div>
              <div className="col">
                <span></span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer End */}
    </div>
  );
};

export default Contact;
