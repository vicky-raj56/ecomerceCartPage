import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeToCart } from "../app/CartSlice/cartSlice";
import { Link } from "react-router-dom";

function CardPage({ data }) {
  const { id, thumbnail, title, brand, price, rating } = data;
  const cartItemSelector = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();
  return (
    <div>
      <div className="card w-75 rounded-lg border bg-gray-100 text-black hover:scale-101 delay-75 transition-all">
        <Link to={`/product/${id}`}>
          <div className="image w-full h-45 overflow-hidden bg-transparent text-transparent p-2 ">
            <img
              src={thumbnail}
              alt="image"
              className="object-cover w-full h-full hover:scale-105 transition-all "
            />
          </div>
        </Link>
        <div className="item-info flex flex-col  p-2 font-semibold overflow-hidden px-3">
          <h1 className="text-nowrap overflow-hidden text-xl">{title}</h1>
          <h1 className="opacity-[0.5]">{brand}</h1>
          <h1 className="text-blue-500 font-bold">₹ {price}</h1>

          <h1 className="text-lg">⭐{rating}</h1>

          {cartItemSelector.find((cartItem) => cartItem.id === id) ? (
            <button
              className="px-2 my-2 py-2 text-lg  bg-[#de3506] rounded-lg text-white font-semibold cursor-pointer hover:bg-[#de6511]   "
              onClick={() => {
                dispatch(removeToCart(id));
              }}
            >
              remove to Cart
            </button>
          ) : (
            <button
              className="px-2 my-2 py-2 text-lg bg-[#38788e] rounded-lg text-white font-semibold cursor-pointer hover:bg-[#38899e]  "
              onClick={() => {
                // console.log("hello");
                dispatch(addToCart(data));
              }}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CardPage;
