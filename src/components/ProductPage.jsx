import axios from "axios";
import React, { useEffect, useState } from "react";
import CardPage from "./CardPage";
import { productFetched } from "../app/productFetchSlice/productfetchSlice";
import { useDispatch, useSelector } from "react-redux";

function ProductPage() {
  // const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const productData = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  // console.log(productData);

  useEffect(() => {
    dispatch(productFetched());
  }, []);

  if (status === "loading" || !productData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold">Loading products from Redux....</h1>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <strong className="font-bold">Oops! Kuch gadbad ho gayi.</strong>
        <span className="block sm:inline"> {error}</span>
        <button
          onClick={() => dispatch(productFetched())}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Try Again 🔄
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="cards flex gap-5 flex-wrap items-center px-10 py-5">
        {productData.map((item) => (
          <div className="card" key={item.id}>
            <CardPage data={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductPage;
