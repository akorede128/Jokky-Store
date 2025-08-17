import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.css";
import "../App.css";


const Home = () => { 

    return (
        <div className="container-fluid">

            {/* Nav Start */}
      <div className="row mb-3">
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
                    <Link className="nav-link active" aria-current="page" to="/">
                      Home
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link active" to="/Contact">
                      Contact
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link active" to="/Ecommerce">
                      Shop
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/#">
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

      {/* carousel start */}
      <div className="row mt-4">
        <div
            id="carouselExampleAutoplaying"
            className="carousel slide mt-4"
            data-bs-ride="carousel"
        >
            <div className="carousel-inner mt-2">
            <div className="carousel-item active">
                <img
                src="images/Cream Minimalist.jpg"
                className="d-block w-100"
                alt="Fashion-over1"
                />
            </div>
            <div className="carousel-item">
                <img
                src="images/Blue Ecommerce.jpg"
                className="d-block w-100"
                alt="Fashion-over2"
                />
            </div>
            <div className="carousel-item">
                <img
                src="images/Colorful Lights.jpg"
                className="d-block w-100"
                alt="Fashion-over4"
                />
            </div>
            </div>
            <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
            >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
            </button>
            <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
            >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
            </button>
        </div>
      </div>
      {/* carousel end */}

      {/* About section */}
        <div className="row d-flex column-gap-4 justify-content-center mx-lg-4 py-5">
  <div className="col">
    <p className="fs-2 text-center text-lg-start text-success text-opacity-75">
      About Are Product
    </p>
    <div className="p-5 mb-2 text-body rounded-5 px-lg-5" id="colored">
      <div className="p-2">
        <p className="fs-5">
          Jokky Store is a trusted online store in Nigeria where you can buy almost anything
        </p>
        <span>
          You just visit the site, add products to your cart, checkout, and Jumia delivers to your door. You can pay online or on delivery in some areas, and you can return items if they’re not okay.
        </span>
      </div>
    </div>
  </div>
  <div className="col">
    <p className="fs-2 text-center text-lg-end text-success text-opacity-75">
      About Are Order
    </p>
    <div className="p-5 mb-2 text-body rounded-5 px-lg-5" id="colored">
      <div>
        <p className="fs-5">How We Process Your Order</p>
        <span>
          Once you place an order on our website, you’ll receive an instant confirmation email. Our team processes your order within 24 hours. Once shipped, you’ll receive a tracking number so you can follow your package every step of the way. We offer secure checkout, easy returns, and customer support 7 days a week.
        </span>
      </div>
    </div>
  </div>
        </div>
      {/* About section end */}

        {/* About jokky start */}
        <div>
  <p className="fs-2 text-center text-primary">About Jokky Store</p>
        </div>
        <div className="row py-2 mx-2 align-items-center">
  <div className="col-12 col-md-6 p-4 rounded-4 mb-3" id="colored">
    <p className="fs-4 py-2">Welcome to Jokky Store, Your Smart Online Shopping Partner!</p>
    <span className="mx-1">
      At Jokky Store, we make shopping simple, fast, and affordable. Whether you're buying clothing, phones, we deliver quality products straight to your door. We believe in great service, honest pricing, and customer satisfaction. From easy ordering to fast delivery, our team works hard to give you a stress-free shopping experience.
    </span>
    <p className="mx-1 py-1">Why choose us?</p>
    <ul>
      <li>
        <p><b>✅ Trusted and secure shopping platform</b></p>
      </li>
      <li>
        <p><b>🚚 Fast delivery in</b></p>
      </li>
      <li>
        <p><b>💳 Safe payment options</b></p>
      </li>
      <li>
        <p><b>💬 Friendly customer support on WhatsApp & phone</b></p>
      </li>
      <li>
        <p><b>🔁 Easy returns if something’s not right</b></p>
      </li>
    </ul>
  </div>
  <div className="col-12 col-md-6">
    <img
      src="images/'.jpg" /* Replace with your actual image */
      alt="Jokky Store example"
      className="form-control"
    />
    {/* Uncomment if you want to use video */}
    {/* <video
      src="images/Black White.mp4"
      type="video/mp4"
      controls
      className="mx-2"
      width="300px"
    ></video> */}
  </div>
        </div>
        {/* About jokky end */}

        {/* FAQ Accordion Section */}
        <div className="row my-4">
  <div className="col col-12 col-md-8 col-lg-6 mx-auto">
    <div className="accordion w-100" id="accordionExample">
      {/* Accordion Item 1 */}
      <div className="accordion-item w-100">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseOne"
            aria-expanded="false"
            aria-controls="collapseOne"
          >
            How do I place an order?
          </button>
        </h2>
        <div
          id="collapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Just browse our products, add what you want to your cart, and click “Checkout.” Then
            follow the steps to enter your details and make payment.
          </div>
        </div>
      </div>

      {/* Accordion Item 2 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTwo"
            aria-expanded="false"
            aria-controls="collapseTwo"
          >
            Do I need an account to order?
          </button>
        </h2>
        <div
          id="collapseTwo"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            No, you can check out as a guest. But creating an account lets you track orders and save your
            delivery details for next time.
          </div>
        </div>
      </div>

      {/* Accordion Item 3 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseThree"
            aria-expanded="false"
            aria-controls="collapseThree"
          >
            What payment methods do you accept?
          </button>
        </h2>
        <div
          id="collapseThree"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            We accept card payments (Visa, MasterCard), mobile transfers, and sometimes cash on delivery
            (COD), depending on your location.
          </div>
        </div>
      </div>

      {/* Accordion Item 4 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseFour"
            aria-expanded="false"
            aria-controls="collapseFour"
          >
            Can I track my order?
          </button>
        </h2>
        <div
          id="collapseFour"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Yes! After placing your order, we’ll send you a tracking link or you can log into your
            account to check the status.
          </div>
        </div>
      </div>

      {/* Accordion Item 5 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseFive"
            aria-expanded="false"
            aria-controls="collapseFive"
          >
            Can I cancel or change my order?
          </button>
        </h2>
        <div
          id="collapseFive"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Yes—if your order hasn’t shipped yet. Contact us as soon as possible to make changes.
          </div>
        </div>
      </div>

      {/* Accordion Item 6 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseSix"
            aria-expanded="false"
            aria-controls="collapseSix"
          >
            What if I receive the wrong item or it’s damaged?
          </button>
        </h2>
        <div
          id="collapseSix"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Sorry about that! Please contact us with a photo of the item and we’ll arrange a replacement
            or refund.
          </div>
        </div>
      </div>

      {/* Accordion Item 7 (fixed typo collapseSeven) */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseSeven"
            aria-expanded="false"
            aria-controls="collapseSeven"
          >
            Is shopping on your website safe?
          </button>
        </h2>
        <div
          id="collapseSeven"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Absolutely! Our website is secured with encryption and trusted payment gateways to keep your
            information safe.
          </div>
        </div>
      </div>

      {/* Accordion Item 8 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseEight"
            aria-expanded="false"
            aria-controls="collapseEight"
          >
            Do you offer discounts or promo codes?
          </button>
        </h2>
        <div
          id="collapseEight"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Yes! Follow us on social media or subscribe to our newsletter to get the latest deals and promo
            codes.
          </div>
        </div>
      </div>

      {/* Accordion Item 9 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseNine"
            aria-expanded="false"
            aria-controls="collapseNine"
          >
            How can I contact customer service?
          </button>
        </h2>
        <div
          id="collapseNine"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            You can reach us via WhatsApp, email jokkystore@email.com, or call us at +234 813-781-4901.
            We respond fast!
          </div>
        </div>
      </div>

      {/* Accordion Item 10 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTen"
            aria-expanded="false"
            aria-controls="collapseTen"
          >
            Can I pre-order items that are out of stock?
          </button>
        </h2>
        <div
          id="collapseTen"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            Yes! If a product is out of stock, you can request to be notified when it’s back—or pre-order
            if allowed.
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="col">
    <div className="col d-none d-lg-block">
      <img
        src="images/question.avif"
        alt="Question"
        width="550px"
        className="d-none d-lg-block"
      />
    </div>
  </div>
        </div>
        {/* FAQ Accordion Section end */}


        <div className="rounded-5 py-5" id="colored">
        <div className="row col-lg-mx-4 p-4 column-gap-3 justify-content-center">
          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3">
            <span>
              "I ordered a hoodie and it arrived in just 3 days. The material is soft and fits perfectly. I’ll definitely be shopping here again!"
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-1.jpeg" alt="Amanda R." className="review-img" />
                <p className="mt-3">
                  <i>— Amanda R.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "Had a small issue with my order and they responded within hours. They fixed it right away and even gave me a discount code for next time. Very impressed!"
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/boy-1.jpeg" alt="Jason T." className="review-img" />
                <p className="mt-3">
                  <i>— Jason T.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "I was worried about shopping online, but the checkout process was secure and smooth. I got order updates every step of the way."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-2.jpeg" alt="Lina M." className="review-img" />
                <p className="mt-3">
                  <i>— Lina M.</i>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row col-lg-mx-4 p-4 column-gap-3 justify-content-center">
          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3">
            <span>
              "The items looked just like the pictures and were great quality. It’s nice to find a store that’s both stylish and trustworthy."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/boy-2.jpeg" alt="Derrick P." className="review-img" />
                <p className="mt-3">
                  <i>— Derrick P.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "From browsing to delivery, everything was seamless. Great variety, great prices, and no issues at all."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-3.jpeg" alt="Sophie L." className="review-img" />
                <p className="mt-3">
                  <i>— Sophie L.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "My order came neatly packed and with a thank-you note! It’s the little things that make me want to come back."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-5.webp" alt="Rachel W." className="review-img" />
                <p className="mt-3">
                  <i>— Rachel W.</i>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row col-lg-mx-4 p-4 column-gap-3 justify-content-center">
          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3">
            <span>
              "I was pleasantly surprised by the quality of the products. They looked better in person. I’ll be recommending this site to my friends."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/boy-3.webp" alt="Marcus V." className="review-img" />
                <p className="mt-3">
                  <i>— Marcus V.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "This was my first order, and I’m happy I chose this site. Secure checkout, real tracking, and everything arrived on time."
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-4.jpeg" alt="Fatima K." className="review-img" />
                <p className="mt-3">
                  <i>— Fatima K.</i>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 my-2 bg-body rounded-5 p-4 col-md-4 col-sm-12 col-lg-3 col-lg-mt-3">
            <span>
              "What I love most is that the items actually look like what’s pictured on the site. No surprises. That’s rare these days!"
            </span>
            <p className="mt-2">⭐⭐⭐⭐⭐</p>
            <div className="row">
              <div className="col d-flex column-gap-3">
                <img src="images/girl-6.jpg" alt="Ajoke J." className="review-img" />
                <p className="mt-3">
                  <i>— Ajoke J.</i>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shop with confidence section */}
      <div className="row justify-content-center py-5 px-lg-5 mx-1 my-4 rounded-5" id="colored">
        <div className="col px-lg-5">
          {[
            {
              title: "🛡️ Shop With Confidence",
              text: "At Jokky Store, your safety and satisfaction are our top priorities. We understand how important it is to shop with peace of mind—and that’s exactly what we offer.",
            },
            {
              title: "🔒 Secure Payments",
              text: "We use trusted and encrypted payment gateways to protect your personal and financial information. Your data is never stored on our servers and is processed securely through industry-leading platforms like PayPal, Stripe, Shopify Payments, etc.",
            },
            {
              title: "✅ Trusted Website",
              text: "Our website is SSL-encrypted which means your connection is private and your data stays safe. We regularly update and monitor our site to ensure maximum security.",
            },
            {
              title: "🚚 Reliable Delivery",
              text: "We partner with trusted shipping carriers to ensure your order arrives safely and on time. You'll receive a tracking number as soon as your order ships, so you always know where your items are.",
            },
            {
              title: "🤝 Customer Support You Can Count On",
              text: "Got questions? Our friendly customer support team is here to help. Whether you need help with an order or just have a quick question, we’re only a message away.",
            },
            {
              title: "💬 Real Reviews From Real Customers",
              text: "Don’t just take our word for it—check out what our customers have to say! We’re proud to have built a reputation for great service and quality products.",
            },
            {
              title: "💯 100% Satisfaction Guarantee",
              text: "If you're not happy with your order, we offer easy returns and hassle-free exchanges. Your satisfaction means everything to us.",
            },
          ].map(({ title, text }, i, arr) => (
            <div key={i} className="mx-lg-3 px-lg-5">
              <div className="px-lg-5">
                <h3>
                  <strong>{title}</strong>
                </h3>
                <span>{text}</span>
              </div>
              <div className={`px-lg-5 py-4${i === arr.length - 1 ? " py-lg-4" : ""}`}>
                {i !== arr.length - 1 && <hr />}
              </div>
            </div>
          ))}
        </div>
      </div>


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
    )
}

export default Home;