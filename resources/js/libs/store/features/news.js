import { createAsyncThunk, createSelector, createSlice, current } from '@reduxjs/toolkit'
import axios from 'axios'

const fetchNews = createAsyncThunk('data/fetchNews', async () => {
  try {
     const response = await axios.get(`/api/news${document.location.search}`)
     return response.data;
  } catch (error) {
     throw error;
  }
});

const fetchNewsById = createAsyncThunk('data/fetchNewsById', async (id, { getState }) => {
   try {
      const state = getState()
      const item = state.news.data.filter(el => el.id == id)
      if(item.length>0) return item[0]
      
      const response = await axios.get(`/api/news/${id}`)
      return response.data;
   } catch (error) {
      throw error;
   }
 });

const newsSlice = createSlice({
  name: 'news',
  initialState: {
    data: [],
    current: {},
    itemsOnPage: 1,
    pagesCount: 1,
    status: 'idle',
    error: null
  }, 
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
         state.status = 'pending';
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
         state.status = 'fulfilled';
         state.data = action.payload.data;
         state.itemsOnPage = action.payload.pagination.items_on_page;
         state.pagesCount = action.payload.pagination.pages_count;
      })
      .addCase(fetchNews.rejected, (state, action) => {
         state.status = 'rejected';
         state.error = action.error.message;
      })
      .addCase(fetchNewsById.pending, (state) => {
         state.status = 'pending';
      })
      .addCase(fetchNewsById.fulfilled, (state, action) => {
         state.status = 'fulfilled';
         state.current = action.payload;
      })
      .addCase(fetchNewsById.rejected, (state, action) => {
         state.status = 'rejected';
         state.error = action.error.message;
      });
 },
})

export { fetchNews, fetchNewsById };


export default newsSlice.reducer