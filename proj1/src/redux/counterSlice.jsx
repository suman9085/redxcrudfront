import { createSlice } from "@reduxjs/toolkit";

const counterslice = createSlice({
  //state
  name: "counter",
  initialState: {
    count: 10,  //variable
    items: [12, 34, 56, 67],
  },
  //function
  reducers:{
    increment:(state)=>{
        state.count += 1
    },
    decrement:(state)=>{
        state.count -=1
    }
  }
});

export const {increment,decrement} = counterslice.actions
export default counterslice.reducer;
