import { configureStore } from '@reduxjs/toolkit'
import newsSlice from './features/news'
import categoriesSlice from './features/categories'

export default configureStore({
  reducer: {
    news: newsSlice,
    categories: categoriesSlice
  },
})