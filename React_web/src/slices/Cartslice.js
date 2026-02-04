import {createSlice } from "@reduxjs/toolkit"

const Cartslice = createSlice({
    name:"cart-slice",
    initialState: {
        cartItems:[]
    },
    reducers :{
        addToCartAction:(state,{payload})=>{
            console.log("addToCartAction")
            const index = state.cartItems.findIndex((f)=>f.fid==payload.fid)
            if(index ==-1){
                state.cartItems.push(payload)
            }
        },
        incrementQtyAction:(state,{payload})=>{
            const index = state.cartItems.findIndex((f)=>f.fid ==payload)
            state.cartItems[index].quantity +=1
   
        },
         decrementQtyAction:(state,{payload})=>{
            const index = state.cartItems.findIndex((f)=>f.fid ==payload)
            if(state.cartItems[index].quantity ==1){
                state.cartItems.splice(index,1)
            }
            else
                state.cartItems[index].quantity -= 1

        },
        emptyCartAction:(state)=>{
            state.cartItems = []
        }



    }

})


export const {addToCartAction,incrementQtyAction,decrementQtyAction ,emptyCartAction} = Cartslice.actions
export default Cartslice