import React, { useState } from "react";

import { Link, useNavigate } from "react-router";
import { registerUser } from "../services/user";

import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [mobile, setMobile] = useState("")
   

  const signup = async () => {
    // const r = res.data.data;
  
     if (name == "") {
       toast.error("Enter name")
       console.log("invalid name");}
    else if (email == "") { 
       toast.error("Enter Email")
       console.log("invalid Email");}
    else if (password == "") {
      toast.error("Enter Password")
      console.log("invalid password");}
    else if (mobile == "") {
       toast.error("Enter Mobile")
       console.log("invalid mobile");}
    else{
      console.log("inside fun")
    
      const result = await registerUser(name, email, password, mobile);
    // const r = rel.data.data
    //  console.log(result)
    if (result.status == "success") {
      toast.success("signup Done");
      navigate("/");
    } 
    else
      toast.error(result.error);
  }
}
  
    

  return (
    <>
      <div className="container w-75">
        <div className="mb-3 mt-5">
          <label for="inputName" className="form-label" >
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="inputName"
            placeholder="name"
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3 mt-3">
          <label for="inputEmail" className="form-label">
            Email
          </label>
          <input
            type="Email"
            className="form-control"
            id="inputEmail"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3 mt-3">
          <label for="inputPassword" className="form-label" >
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="inputPassword"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mb-3 mt-3">
          <label for="inputMobile" className="form-label" required>
            Mobile
          </label>
          <input
            type="tel"
            className="form-control"
            id="inputMobile"
            placeholder="Mobile" required
            
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        <div>
          <label>Have an account ?</label>
          <Link to="/" Click Here>
            Click Here
          </Link>
        </div>
        <div className="mb-3">
          <button className="btn btn-success" onClick={signup}>
            Signup
          </button>
        </div>
      </div>
    </>
  );
}


export default Register;

/*
const r = res.data.data
if(data.name== " ")
console.log(invalid name)
else if(data.email== " ")
console.log(invalid Email)
else if(data.Password== " ")
console.log(invalid password)
else if(data.mobile== " ")
console.log(invalid mobile)
*/
