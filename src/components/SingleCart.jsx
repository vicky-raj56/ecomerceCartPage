import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementQuantity,
  incrementQuantity,
} from "../app/CartSlice/cartSlice";

function SingleCart({ data }) {
  const cartData = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="border border-gray-200  rounded w-200 mx-auto bg-gray-100 m-3 h-full border-res-800">
      <div className="cart flex items-center justify-between px-10   ">
        <div className="image w-30 h-30 ">
          <img
            src={data.thumbnail}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="cart-info text-lg font-semibold flex flex-col items-end justify-center">
          <h1>{data.title}</h1>
          <h1 className="text-blue-500">
            ₹{" "}
            {data.price
              ? (data.price * data.quantity).toFixed(2)
              : data.price.toFixed(2)}
          </h1>
          <div className="add-remove  flex items-center justify-center gap-2 bg-gray-200 px-2 rounded font-bold ">
            <span
              className="text-4xl cursor-pointer inline-block"
              onClick={() => dispatch(decrementQuantity(data.id))}
            >
              -
            </span>
            <span className=" inline-block mt-2">{data.quantity}</span>
            <span
              className="cursor-pointer text-3xl  inline-block"
              onClick={() => dispatch(incrementQuantity(data.id))}
            >
              +
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleCart;
