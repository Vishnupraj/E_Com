import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchProducts } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice"; // <- apna slice banao

export default function Productdetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const product = items.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-[#FFF] p-4 rounded-lg shadow-md hover:shadow-xl transition flex  justify-between h-[350px] border border-[#C1D8C3]">
      
       <div className=" w-[50%]">
         <img
          src={product.image}
          alt={product.title}
          className="w-full h-40 object-contain mb-4"
        />
         
       
       
       </div>
      <div className="flex flex-col justify-between items-start">
        <div className="flex flex-col gap-5">
            <h3 className="text-lg font-semibold h-14 overflow-hidden text-[#6A9C89]">
          {product.title}
        </h3>

        <p className="text-[#FFA725] font-bold">${product.price}</p>   
            <p>{product.description}</p> <br />
             
          

      </div>  
        <button
        onClick={() => dispatch(addToCart(product))}
        className="w-full mt-3 bg-[#FFA725] text-[#6A9C89] px-4 py-2 rounded-md hover:bg-[#6A9C89] hover:text-[#FFA725] transition"
      >
        Add to Cart
      </button>
      </div>
    </div>
  );
}

