import React, { useEffect,useState } from 'react'
import { getFoods } from '../services/food'
import { toast } from 'react-toastify'
import config from '../services/config'
import { useDispatch } from 'react-redux'
import { addToCartAction } from '../slices/Cartslice'




function FoodList() {
  const[foodItems , setFoodItems] =useState([])
   const dispatch = useDispatch()
  foodItems.quantity = 1
  const   addToCart= (foodItems)=>{
    console.log("done")
    dispatch(addToCartAction(foodItems))
  }

  useEffect(()=>{
    getFoodItems()
  },[])

  const getFoodItems = async ()=>{
    const result = await getFoods()
    if(result.status =='success'){
      setFoodItems(result.data)
    }
    else
      toast.error(result.error)

  }
  console.log("hello")

  return (

    <div className='container'>
     <div className='row'>
      {foodItems.map(f=>{
        // let quantity = f.quantity
// 
        const {name,description,price,} = f
        
        const Iurl = config.Base_URL +'/foodimage/' + f.image
        const FI ={name,description,price,Iurl,quantity:1}
        return <div className='col'>
          <div className="card mt-3" style={{width: "15rem"}}>
  <img className="card-img-top fixed-img" src={Iurl} alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{FI.name}</h5>
    <p className="card-text">{FI.description}</p>
   <div className='d-flex justify-content-between'>
    <h5 className='card-title' >{FI.price}</h5>
    <button className='btn btn-warning' onClick={()=>addToCart(FI)}>Add to cart</button>
   </div>
     </div>
</div>
        </div>
      })}
     </div>

      

    </div>
  )
}

export default FoodList