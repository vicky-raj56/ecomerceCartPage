import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart, removeToCart } from "../app/CartSlice/cartSlice";

function SingleCardpageDetail() {
  const dispatch = useDispatch();
  const { id } = useParams();
  console.log(id);
  const cardData = useSelector((state) => state?.products?.items);
  const cartdata = useSelector((state) => state.cart.items);
  // console.log("selectoradta", cardData);
  const singleCardData = cardData.find((item) => item.id === Number(id));
  // console.log("dataaao", singleCardData);

  if (!singleCardData) {
    return (
      <h1 className="text-center mt-10">
        Product nahi mila ya Loading ho rahi hai...
      </h1>
    );
  }
  return (
    <div className="p-10 flex gap-10">
      <div className="w-1/2 h-120 ">
        <img
          src={singleCardData.thumbnail}
          alt={singleCardData.title}
          className="w-full rounded-lg shadow-sm h-full object-cover"
        />
      </div>
      <div className="w-1/2">
        <h1 className="text-4xl font-bold mb-4">{singleCardData.title}</h1>

        <h2 className="text-2xl text-blue-600 font-bold mb-4">
          ₹ {singleCardData.price}
        </h2>
        <p className="text-gray-600 mb-6">{singleCardData.description}</p>
        <p className="text-gray-800 font-semibold mb-6">
          {singleCardData.brand}
        </p>

        <p className="text-gray-800 font-semibold mb-6">
          {singleCardData.category}
        </p>
        <p className="text-gray-800 font-semibold mb-6">
          {" "}
          ⭐{singleCardData.rating}
        </p>

        {cartdata.some((item) => item.id === Number(id)) ? (
          <button
            className="bg-orange-500 text-white px-8 cursor-pointer py-3 rounded-lg font-bold hover:bg-orange-600 transition-all"
            onClick={() => dispatch(removeToCart(singleCardData.id))}
          >
            remove to cart
          </button>
        ) : (
          <button
            className="bg-[#38788e] cursor-pointer text-white px-8 py-3 rounded-lg font-bold hover:bg-[#38799e] transition-all"
            onClick={() => dispatch(addToCart(singleCardData))}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

export default SingleCardpageDetail;
