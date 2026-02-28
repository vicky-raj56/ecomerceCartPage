import React from "react";
import Navbar from "./components/Navbar";
import ProductPage from "./components/ProductPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PageNotFound from "./components/PageNotFound";
import CartPage from "./pages/CartPage";
import SingleCardpageDetail from "./components/SingleCardpageDetail";

function App() {
  return (
    <BrowserRouter>
      {/* <Navbar/> */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<SingleCardpageDetail />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
