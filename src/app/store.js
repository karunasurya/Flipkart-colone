import { configureStore } from "@reduxjs/toolkit";
import slice from "../slice/Slice";
import  cartSlice from "../slice/Cartslice";

const store = configureStore ({
    reducer:{
        loginData : slice,
        cartData : cartSlice
    }
    
})

export default store