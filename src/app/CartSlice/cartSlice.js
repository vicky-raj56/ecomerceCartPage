import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [],
  },
  reducers: {
    addToCart: (state, action) => {
      // console.log(action.payload);
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeToCart: (state, action) => {
      console.log("id", action.payload);
      const filteredData = state.items.filter((item) => {
        if (item.id !== action.payload) {
          return item;
        }
      });
      state.items = filteredData;
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    allClearCart: (state) => {
      state.items = [];
      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeToCart, allClearCart } = cartSlice.actions;
export default cartSlice.reducer;
