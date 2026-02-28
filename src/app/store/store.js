import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../CartSlice/cartSlice.js";
import productFatechSlice from "../productFetchSlice/productfetchSlice.js";
const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productFatechSlice,
  },
});
export default store;
