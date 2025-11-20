import { configureStore } from '@reduxjs/toolkit';
import cardReducer from './slice'
import productsReducer from './productSlice'

const store = configureStore({
  reducer: {
    card:cardReducer,
    products:productsReducer
  }
});

export default store;