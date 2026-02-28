import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const productFetched = createAsyncThunk("product/fetch", async () => {
  const response = await axios.get("https://dummyjson.com/products");
  // console.log("data fetched from slice", response.data.products);
  return response.data.products;
});

let initialState = {
  items: [],
  status: "idle",
  error: null,
};
const productFatechSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(productFetched.pending, (state) => {
      state.status = "loading";
    });
    builder
      .addCase(productFetched.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(productFetched.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});
export default productFatechSlice.reducer;
