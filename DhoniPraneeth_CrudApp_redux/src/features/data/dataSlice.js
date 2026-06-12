import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const loadProducts = createAsyncThunk('data/loadProducts', async () => {
  const response = await axios.get('/data.json');
  return response.data;
});

const initialState = {
  items: [],
  filter: '',
  status: 'idle',
  error: null
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    addProduct: (state, action) => {
      const newId = Math.max(...state.items.map(p => p.id), 0) + 1;
      state.items.push({
        id: newId,
        ...action.payload
      });
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { setFilter, addProduct, deleteProduct } = dataSlice.actions;
export default dataSlice.reducer;
