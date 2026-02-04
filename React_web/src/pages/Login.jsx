import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { loginUser } from '../services/user'
import { UserContext } from '../App'


import { toast } from "react-toastify";

function Login() {
  const {user,setUser} =useContext(UserContext)
  const navigate =useNavigate()
  const [email,setEmail] =useState("")
  const [password,setPassword] =useState("")


  const signin = async()=>{
    // console.log(email)
    //  console.log(password)

    try{
      const result = await  loginUser(email,password)
      if(result.status =='success'){
        window.sessionStorage.setItem('token',result.data.token)
        setUser({
          name:result.data.name,
          email:result.data.email,
          mobile:result.data.mobile
        })
        toast.success('Login Successfull')
        navigate('/home/food-list')
        // navigate('/home')
      }
      else 
        toast.error(result.error)

    }
     catch(ex){
      console.log(ex)
    }
   
  }
 
  return (
    <>    <div className='container w-50'>
            <div className="mb-3 mt-3">
                <label for="inputEmail" className="form-label">Email address</label>
                <input type="email" className="form-control" id="inputEmail" onChange={(e)=>setEmail(e.target.value)} placeholder="name@example.com"  />
            </div></div>
            <div className='container w-50'>
            <div className="mb-3 mt-3">
                <label for="inputPassword" className="form-label">Password</label>
                <input type="password" className="form-control" id="inputPassword" onChange={(e)=>setPassword(e.target.value)} placeholder="password" />
            </div></div>

            <div className='container w-50'>
            <div className="mb-3 mt-3">
               <button className='btn btn-success' onClick={signin}>Signin</button> 
               
               <div>
                <label>Don'n Have account ? </label>
                <Link to="register">Click Here.</Link></div>
            </div>
            </div>
            </>

           
  )
}

export default Login