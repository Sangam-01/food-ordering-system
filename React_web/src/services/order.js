
import axios from "axios"
import config from "./config"
import {toast} from "react-toastify"

   const url = config.Base_URL + '/order'
    const headers={
        token : window.sessionStorage.getItem('token')
    }
    
export async function placeOrder(total_amount,foodItems){
 const body = {
        total_amount,
        foodItems
    }
    try {
        const res = await axios.post(url,body,{headers})
        return res.data
        
    } catch (error) {
         toast.error(error)
        
    }
}

export async function getUserOrders() {
    try {
        const res = await axios.get(u7se,{headers})
        return res.data
        
    } catch (error) {
        toast.error(error)
        
    }
}

export async function updateStatus(oid,status) {
    const body ={
        oid, 
        status
    }
    try {
        const res = await axios.put(url , body ,{headers})
        return res.data
    } catch (error) {
      toast.error(error)        
    } 
    
}

