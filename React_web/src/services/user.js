
import { toast } from "react-toastify";

import axios from "axios"
import config from "./config";

export async  function loginUser(email,password){
    try{
        const url = config.Base_URL +'/user/signin'
        const userbody ={email,password}
        const res =  await axios.post(url,userbody)
    
        console.log(res.data.data)
        return res.data
    }
    catch(ex){
        toast.error(ex)
    }
}

export  async function registerUser(name,email,password,mobile){
    try{
        const url = config.Base_URL+'/user/signup'
        const body = {name,email,password,mobile}
        const response =await axios.post(url,body)

        //  console.log(response.data.data)
        console.log(response.data.status)
       return response.data
    }catch(err){
        toast.error(err)
    }
    
}

export async function getProfile(){
    try{
        const Url = config.Base_URL + '/user/profile'
        const headers ={
            token :window.sessionStorage.getItem('token')
        }
        const res = await axios.get(Url,{headers})

        return res.data

    }
    catch(error){
    
        toast.error(error)
    }

}
export async function updateUser(mobile) {
    try {
        const url = config.Base_URL +'/user'
        const body = {mobile}
        const headers ={
            token :window.sessionStorage.getItem('token')
        }
        const res = await axios.put(url,body,{headers})
        return res.data
        
    } catch (error) {
        toast.error(error)
        
    }
    
}