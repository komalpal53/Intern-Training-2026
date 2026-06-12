import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "https://fakestoreapi.com/products";

/* READ */
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await axios.get(API);
  return res.data;
});

/* ADD */
export const addProduct = createAsyncThunk("products/add", async (data) => {
  const res = await axios.post(API, data);
  return res.data;
});

/* UPDATE */
export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, data }) => {
    const res = await axios.put(`${API}/${id}`, data);
    return res.data;
  }
);

/* DELETE */
export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;