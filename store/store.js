import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../screens/todoSlice';

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
