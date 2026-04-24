import { createSlice } from "@reduxjs/toolkit";

  const authSlice =createSlice({
   name:"auth",
   initialState:{
    isLoginIn:false,
    user:null
   },
   reducers:{
    login:(state,action)=>{
        state.isLoginIn=true
        state.user = action.payload
    },
    logout:(state)=>{
        state.isLoginIn=false
        state.user = null
    }
   }
})

export const {login,logout} = authSlice.actions
export default authSlice.reducer