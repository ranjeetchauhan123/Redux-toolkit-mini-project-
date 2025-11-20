import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk(
  'products/fetchProduct',
  async () => {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    return data.products;
  }
);

const initialState = {
  items: [],
  status: "idle",  
  error: null
};

const productSlice = createSlice({
  name: 'ProductSlice',
  initialState,
  extraReducers: (builder) => {

    builder.addCase(fetchProduct.pending, (state) => {
      state.status = "loading";
    });

    builder.addCase(fetchProduct.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    });

    builder.addCase(fetchProduct.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    });

  }
});

export default productSlice.reducer;
