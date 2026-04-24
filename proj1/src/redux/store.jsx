import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './counterSlice'
import todoSlice from './todoSlice';
import authReducer from './AuthSlice';

const store = configureStore({
    reducer:{
      counter:counterSlice,
      todo:todoSlice,
      auth:authReducer
    }
})

export default store