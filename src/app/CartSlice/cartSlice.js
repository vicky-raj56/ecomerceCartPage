import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [],
  },
  reducers: {
    //ye wala sirf single quantity add krne ke liyye h
    // addToCart: (state, action) => {
    //   // console.log(action.payload);
    //   state.items.push(action.payload);
    //   localStorage.setItem("cart", JSON.stringify(state.items));
    // },

    //ye multiple quantiity ke liye
    addToCart: (state, action) => {
      // Check karo kya item pehle se cart mein hai?
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        // Agar hai, toh sirf uski quantity badhao
        existingItem.quantity += 1;
      } else {
        // Agar naya hai, toh item bhejte waqt quantity 1 set karke push karo
        state.items.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeToCart: (state, action) => {
      //action.paylod me direct id aaya nhi ka pura obje q usne sirf id bheja h
      console.log("id", action.payload);
      const filteredData = state.items.filter((item) => {
        if (item.id !== action.payload) {
          return item;
        }
      });
      state.items = filteredData;
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    // Quantity badhane ke liye
    incrementQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    // Quantity ghatane ke liye
    decrementQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // Agar quantity 1 hai aur user minus dabaye, toh item cart se hata do (Optional)
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    allClearCart: (state) => {
      state.items = [];
      localStorage.removeItem("cart");
    },
  },
});

export const {
  addToCart,
  removeToCart,
  allClearCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;
