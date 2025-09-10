import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// TODO: Import fetchProducts action from productSlice
import { fetchProducts } from "../redux/slices/productSlice";
// TODO: Import addToCart action from cartSlice
import { addToCart } from "../redux/slices/cartSlice";
import { toast } from 'react-toastify';

const Products = () => {
  // TODO: Initialize useDispatch for dispatching actions
  const dispatch = useDispatch();

  // TODO: Get products data and status from Redux store using useSelector
  const { items, status } = useSelector((state) => state.products);

  // TODO: Fetch products from API when component mounts
  useEffect(() => {
    // Dispatch fetchProducts action
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#FFA725]">Products</h2>

      {/* Loading State */}
      {status === "loading" && <p className="text-center text-gray-500">Loading...</p>}

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <div key={product.id} className="bg-[#FFF] p-4 rounded-lg shadow-md hover:shadow-xl transition flex flex-col justify-between h-[350px] border border-[#C1D8C3]">
            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.title} className="w-full h-40 object-contain mb-4" />
              <h3 className="text-lg font-semibold h-14 overflow-hidden text-[#6A9C89]">{product.title}</h3>
              <p className="text-[#FFA725] font-bold">${product.price}</p>
            </Link>
            {/* TODO: Implement Add to Cart functionality */}
            <div className="flex gap-3">
              <button onClick={() => {dispatch(addToCart(product)) ; toast.success("Item Added to Cart")}} className="w-full mt-3 bg-[#FFA725] text-[#6A9C89] px-4 py-2 rounded-md hover:bg-[#6A9C89] hover:text-[#FFA725] transition">
              Add to Cart
            </button>

              <button onClick={() => {dispatch(addToCart(product)) ; toast.success("Item Added to Wishlist")}} className="w-full mt-3  text-[#6A9C89] px-4 py-2 rounded-md hover:bg-[#6A9C89] hover:text-[#FFA725] transition">
              🤍
            </button>
            </div>

            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;



