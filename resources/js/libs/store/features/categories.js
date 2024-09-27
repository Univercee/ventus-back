import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const fetchCategories = createAsyncThunk('data/fetchCategories', async () => {
  try {
     const response = await axios.get('/api/categories')
     return response.data;
  } catch (error) {
     throw error;
  }
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    data: [],
    status: 'idle'
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
       .addCase(fetchCategories.pending, (state) => {
          state.status = 'pending';
       })
       .addCase(fetchCategories.fulfilled, (state, action) => {
          state.status = 'fulfilled';
          state.data = action.payload;
       })
       .addCase(fetchCategories.rejected, (state, action) => {
          state.status = 'rejected';
          state.error = action.error.message;
       });
 },
})

export {
   fetchCategories
};

export default categoriesSlice.reducer