import axios from 'axios'
import { config } from './config'
import AsyncStorage from '@react-native-async-storage/async-storage'

export async function placeOrder(totalAmount, cartItems) {
  try {
    const body = {
      total_amount: totalAmount,
      foodItems: cartItems.map((item) => {
        return { fid: item.fid, quantity: item.quantity }
      }),
    }
    const url = `${config.url}/order/`
    const token = await AsyncStorage.getItem('token')
    const response = await axios.post(url, body, {
      headers: {
        token,
      },
    })
    return response.data
  } catch (ex) {
    return null
  }
}

export async function getOrders() {
  try {
    const url = `${config.url}/order/`
    const token = await AsyncStorage.getItem('token')
    const response = await axios.get(url, {
      headers: {
        token,
      },
    })
    return response.data
  } catch (ex) {
    return null
  }
}
