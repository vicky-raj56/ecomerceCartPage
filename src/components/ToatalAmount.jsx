import React from "react";
import { useSelector } from "react-redux";

function ToatalAmount() {
  const cartData = useSelector((state) => state.cart.items);
  const totalPrice = cartData
    .map((item) => item.price * item.quantity)
    .reduce((acc, current) => acc + current, 0);
  return (
    <div className="border w-200 mx-auto rounded  bg-gray-100 m-3 py-5 border-res-800 px-10 ">
      <h1 className="text-2xl font-semibold text-center ">Total Amount:</h1>
      <div className="title-price border-b p-3 ">
        {cartData.map((item) => (
          <div
            className="cart flex   items-center justify-between"
            key={item.id}
          >
            <p>{item.title}</p>
            <p className="text-blue-600 font-semibold">{item.price}</p>
          </div>
        ))}
      </div>
      <h1 className="text-end px-6 text-lg">
        Total:{" "}
        <span className="text-blue-600 font-semibold ml-2">
          ₹ {Math.round(totalPrice)}
        </span>
      </h1>
    </div>
  );
}

export default ToatalAmount;
