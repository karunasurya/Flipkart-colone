import { createSlice } from "@reduxjs/toolkit";


const initialState={
    user:null,
}

const slice = createSlice({
    name : 'user',
    initialState,

    reducers : {
        setUser : (state,action)=>{
           state.user=action.payload
        },

        deleteuser : (state,action)=>{
            state.user=null
        }
    }
})

export const{setUser,deleteuser}= slice.actions

export default slice.reducer