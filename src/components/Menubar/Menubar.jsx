import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Menubar = () => {
  const { quantities, token, setToken, setQuantities } = useContext(StoreContext);

  const UniqueItemsInCart = Object.values(quantities || {}).filter(qty => qty > 0).length;

  const [active, setActive] = useState("home");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setQuantities({});
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container">

        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="logo" height={45} width={45} className="mx-4" />
        </Link>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={active === 'home' ? "nav-link fw-bold active" : "nav-link"} 
                    to="/" 
                    onClick={() => setActive('home')}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={active === 'explore' ? "nav-link fw-bold active" : "nav-link"} 
                    to="/explore" 
                    onClick={() => setActive('explore')}>
                Explore
              </Link>
            </li>
            <li className="nav-item">
              <Link className={active === 'contact' ? "nav-link fw-bold active" : "nav-link"} 
                    to="/contact" 
                    onClick={() => setActive('contact')}>
                Contact
              </Link>
            </li>
          </ul>

          {/* Right side items */}
          <div className="d-flex align-items-center gap-4">

            {/* Cart Icon */}
            <Link to="/cart">
              <div className="position-relative">
                <img src={assets.cart} alt="cart" height={45} width={45} />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                  {UniqueItemsInCart}
                </span>
              </div>
            </Link>

            {/* If NOT logged in */}
            {!token ? (
              <>
                <button className="btn btn-outline-primary btn-sm" onClick={() => navigate('/login')}>
                  Login
                </button>
                <button className="btn btn-outline-success btn-sm" onClick={() => navigate('/register')}>
                  Register
                </button>
              </>
            ) : (
              <>
                {/* Profile dropdown + My Orders */}
                <div className="dropdown text-end">
                  <a href="#" 
                     className="d-block link-body-emphasis text-decoration-none dropdown-toggle" 
                     data-bs-toggle="dropdown"
                  >
                    <img src={assets.profile} 
                         alt="profile" 
                         width={30} 
                         height={30}
                         className="rounded-circle" />
                  </a>
                  <ul className="dropdown-menu text-small">
                    <li>
                      <button className="dropdown-item" onClick={() => navigate('/myorders')}>
                        My Orders
                      </button>
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={logout}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Menubar;
