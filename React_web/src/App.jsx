import { createContext, useState } from 'react'
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Order from "./pages/Order";
import { Navigate,Route,Routes } from "react-router"
import Profile from "./pages/Profile"
import FoodList from "./pages/FoodList"
import { ToastContainer } from "react-toastify";

export const UserContext = createContext()


function App() {
      const [user,setUser] =useState(null)
   return (

    <>
    <UserContext.Provider value ={{user ,setUser}}>
      <Routes>
        <Route path="*" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/"/>}>
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<Order />} />
          <Route path="food-list" element={<FoodList />} />
          <Route path="profile" element={<Profile/>} />

        </Route>
      </Routes>
      </UserContext.Provider>
      <ToastContainer/>
    </>
  )
}

export default App;
