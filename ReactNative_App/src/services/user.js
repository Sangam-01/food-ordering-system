import axios from 'axios'
import { config } from './config'
import AsyncStorage from '@react-native-async-storage/async-storage'

export async function loginUser(email, password) {
  try {
    const body = { email, password }
    const url = config.url + '/user/signin'
    const response = await axios.post(url, body)
    return response.data
  } catch (ex) {
    return null
  }
}

export async function signupUser(name, mobile, email, password) {
  try {
    const body = { name, mobile, email, password }
    const url = `${config.url}/user/signup`
    const response = await axios.post(url, body)
    return response.data
  } catch (ex) {
    return null
  }
}

export async function getProfile() {
  try {
    const url = `${config.url}/user/profile`
    const token = await AsyncStorage.getItem('token')
    const response = await axios.get(url, {
      headers: { token },
    })
    return response.data
  } catch (ex) {
    return null
  }
}

export async function updateProfile(mobile, address, name) {
  try {
    const url = `${config.url}/user/profile`
    const token = await AsyncStorage.getItem('token')
    const body = { mobile, address, name }
    const response = await axios.put(url, body, {
      headers: { token },
    })
    return response.data
  } catch (ex) {
    console.log(ex)
    return null
  }
}

export async function changePassword(password) {
  try {
    const url = `${config.url}/user/password`
    const token = await AsyncStorage.getItem('token')
    const body = { password }
    const response = await axios.patch(url, body, {
      headers: { token },
    })
    return response.data
  } catch (ex) {
    console.log(ex)
    return null
  }
}
