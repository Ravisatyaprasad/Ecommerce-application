import React from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <>
      <div className="NavSection">
        <Link to="/">
          <div className="title">
            <h2>E-Mart</h2>
          </div>
        </Link>
        <div className="search">
          <input type="text" placeholder="search..." />
        </div>
        <div className="user">
          <div className="user-detail">SignIN/SignUP</div>
          <Link to="/cart">
            <div className="cart">
              Cart-
              <span>{cartItems.length}</span>
            </div>
          </Link>
        </div>
      </div>
      <div className="submenu">
        <ul>
          <Link to="/mobiles">
            <li>Mobiles</li>
          </Link>
          <Link to="/computer">
            <li>Computers</li>
          </Link>
          <Link to="/kitchen">
            <li>Kitchenitems</li>
          </Link>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
