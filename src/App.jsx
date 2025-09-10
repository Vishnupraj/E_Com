import React from "react";
import { Routes, Route } from "react-router-dom";
// TODO: Import Navbar component
import Navbar from "./components/Navbar";
// TODO: Import Products, Cart, Checkout, and Login pages
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Productdetails from "./pages/Productdetails";
import Wishlist from "./pages/Wishlist";
import { ToastContainer } from "react-toastify";


const App = () => {
  return (
    <div>
    

    {/* TODO: Add Navbar component here */}
      <Navbar />
       <ToastContainer position="top-right" autoClose={2000} />
      
      <Routes>
        {/* TODO: Define route for Products page */}
        <Route path="/" element={<Products />} />

        

        {/* TODO: Define protected route for Cart page */}
        <Route
          path="/cart"
          element={
            
              <Cart />
            
          }        
        />
        
        {/* TODO: Define protected route for Checkout page */}
        <Route
          path="/checkout"
          element={
    
              <Checkout />
          }   
          
          
         />

          <Route path="/product/:id" element={<Productdetails />} />

          <Route path="/wishlist" element={<Wishlist/>}/>


      
      </Routes>
    </div>
  );
};

export default App;





