import React from "react";
import Navbar from "../components/Navbar";
import ProductPage from "../components/ProductPage";

function Home() {
  return (
    <div className="w-full min-h-screen text-white bg-gray-900">
      <ProductPage />
    </div>
  );
}

export default Home;
