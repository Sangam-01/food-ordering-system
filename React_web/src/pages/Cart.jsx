import React, { useEffect, useState } from 'react'
import {useDispatch ,useSelector} from "react-redux"
import {incrementQtyAction ,decrementQtyAction ,emptyCartAction} from "../slices/Cartslice"
import config from '../services/config'
import { placeOrder  } from '../services/order'
import { toast } from 'react-toastify'
function Cart() {
  const { cartItems } = useSelector(state =>state.cart)
  console.log(cartItems)
  const dispatch = useDispatch()

  const [total ,setTotal] = useState(0)
  const [qty,setQty] =useState(0)

useEffect(()=>{
  let totalP=0
  let q =0
  for (const f of cartItems){
    
    totalP +=(parseFloat(f.price)* f.q)
    q +=f.q
  
  }
  setTotal(totalP)
  setQty(q)
},[cartItems])

  console.log(cartItems)

const checkout = async()=>{
    const result = await placeOrder(total,cartItems)
    if(result.status =='success'){
        toast.success('order placed')
        dispatch(emptyCartAction())

    }
    else
        toast.error(result.error)
}

  return (
   
    <div className='row'>
            <div className='col-8'>
            
                {cartItems.map(f => {
                  // console.log(imageURL)
                    // const imageURL = config.Base_URL + '/foodimage/' + f.image
                    console.log(f.Iurl)
                    return <div className='d-flex m-3'>
                        <div>
                            <img src={f.Iurl} style={{ width: "120px", height: "100px" }} alt="" />
                        </div>
                        <div className='ms-3'>
                            <h6>{f.name}</h6>
                            <h6>Rs. {f.price}</h6>
                            <div className='d-flex'>
                                <button className='btn btn-outline-secondary' onClick={() => { dispatch(incrementQtyAction(f.fid)) }} >+</button>
                                <div style={{ width: "30px", textAlign: "center", marginTop: "5px" }}>{}</div>
                                <button className='btn btn-outline-secondary' onClick={() => { dispatch(decrementQtyAction(f.fid)) }}>-</button>
                            </div>
                        </div>
                    </div>
                })}
            </div>
            <div className='col-4'>
                <table className='table'>
                    <tbody>
                        <tr>
                            <th colSpan={2}>Bill Summary</th>
                        </tr>
                        <tr>
                            <td>#items</td>
                            <th>{cartItems.length}</th>
                        </tr>
                        <tr>
                            <td>#qty</td>
                            <th>{qty}</th>
                        </tr>
                        <tr>
                            <th>Total Bill</th>
                            <th>{total}</th>
                        </tr>
                    </tbody>
                </table>
                <button className="btn btn-primary" onClick={checkout}>Checkout</button>
            </div>
        </div>
    )
}

export default Cart