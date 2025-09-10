import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// TODO: Import clearCart action from cartSlice
import { clearCart } from "../redux/slices/cartSlice";

const Navbar = () => {
  // TODO: Initialize dispatch using useDispatch
  const dispatch = useDispatch();
  
  // TODO: Initialize navigate using useNavigate
  const navigate = useNavigate();

 

  

  return (
    <nav className="bg-[#FFA725] text-[#FFF5E4] py-4 px-6 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Left Side - Logo */}
        <h1 className="text-xl font-bold">
          <Link to="/" className="hover:text-[#C1D8C3]">E-Shop</Link>
        </h1>

        {/* Center - Navigation Links */}
        <div className="flex space-x-6 text-lg">
          <Link to="/" className="hover:text-[#C1D8C3]">Products</Link>
          <Link to="/cart" className="hover:text-[#C1D8C3]">Cart</Link>
          <Link to="/wishlist" className="hover:text-[#C1D8C3]">Wishlist</Link>
          <Link to="/checkout" className="hover:text-[#C1D8C3]">Checkout</Link>
          
        </div>

        
      </div>
    </nav>
  );
};

export default Navbar;







