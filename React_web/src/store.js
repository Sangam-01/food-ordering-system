import Cartslice from "./slices/Cartslice";
import { configureStore } from "@reduxjs/toolkit";
const store = configureStore({
    reducer :{
        cart :Cartslice.reducer
    }
})

export default store