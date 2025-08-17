import React from "react";
import { Link } from "react-router-dom";
import Product from "./ecommerce/Product";
import CartTable from "./ecommerce/CartTable";
import "bootstrap/dist/css/bootstrap.css";
import "../App.css";

const Ecommerce = () => {
    const [loading, setLoading] = React.useState(true);
    const [products, setProducts] = React.useState([]);
    const [cart, setCart] = React.useState([]);


    const addToCart = (product) => {
        const exist = cart.find((item) => item.id === product.id);
        if (exist) {
            setCart(cart.map((item) => item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item));
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
        alert("Product added to cart");
    }

    React.useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            alert("An Error Occurred: "+ error)
        })
    }, []);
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
                    <Link className="nav-link active" to="/Contact">
                      Contact
                    </Link>
                  </li>
                
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/Ecommerce">
                      Shop
                    </Link>
                  </li>
                  <li className="nav-item">
                    <div className="dropdown">
                      <button
                        className="btn btn-secondary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                       Cart <span>{cart.length}</span>
                      </button>
                      <div className="dropdown-menu">
                        {cart.length > 0 ? (
                        <CartTable cart={cart} />
        
                      ) : (
                          <div className="dropdown-item">No items in cart</div>
                      )}
                      <a href="paystack"  className='dropdown-item'>Check Out</a>
                    </div>
                  </div>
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

    <div className="row justify-content-center mb-3">
        <div className="col-md-12 mt-2">
            <h2 className="text-center">JOKKY STORE</h2>
        </div>
        <div className="col-md-8">
        <div className="row">
       {
        loading ? <div className="text-center">
        <div
          className="spinner-border"
          style={{ width: "3rem", height: "3rem" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <div
          className="spinner-grow"
          style={{ width: "3rem", height: "3rem" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
       : products.map((product, index) => (<Product index={index} addToCart={addToCart} product={product} />))
       }
      </div>
        </div>

    </div>
      
    </div>
  );
};

export default Ecommerce;