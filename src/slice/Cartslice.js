import { createSlice } from "@reduxjs/toolkit";
const initialState ={
    cart :[]
}
export const cartSlice = createSlice({
    name : 'cart',
    initialState,
    reducers :{
        addUser: (state,action)=>{
            state.cart = [...state.cart,action.payload]
        },
        removeCart : (state,action)=>{
            state.cart = state.cart.filter((item,index)=>item.id !== action.payload)
        }
    }
})


export const {addUser,removeCart} = cartSlice.actions
export default cartSlice.reducer