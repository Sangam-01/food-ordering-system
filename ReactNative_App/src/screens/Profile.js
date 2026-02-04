import { StyleSheet, View } from 'react-native'
import Header from '../components/Header'
import EditText from '../components/EditText'
import Button from '../components/Button'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../services/user'

function Profile({ navigation }) {
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const [info, setInfo] = useState(null)

  // get the username from async storage and update on the header
  const getUsername = async () => {
    const name = await AsyncStorage.getItem('username')
    setUsername(name)
  }

  const loadProfile = async () => {
    const result = await getProfile()
    if (result['status'] == 'success') {
      const data = result['data']
      setInfo(data)
      setName(data['name'])
      setEmail(data['email'])
      setPhone(data['mobile'])
      setAddress(data['address'])
    } else {
      alert(result['error'])
    }
  }

  useEffect(() => {
    getUsername()
    loadProfile()
  }, [])

  const onUpdateProfile = async () => {
    if (name.length == 0) {
      alert('please enter name')
    } else if (phone.length == 0) {
      alert('please enter phone')
    } else if (address.length == 0) {
      alert('please enter address')
    } else {
      console.log('calling onUpdateProfile')

      const result = await updateProfile(phone, address, name)
      console.log(result)
      if (result['status'] == 'success') {
        alert('successfully updated')
        navigation.goBack()
      } else {
        alert(result['error'])
      }
    }
  }

  return (
    <View style={styles.container}>
      <Header title={`Hello, ${username}`} />

      {info && (
        <View style={styles.innerContainer}>
          <EditText
            onChangeText={setName}
            value={name}
            label='Name'
            placeholder='enter your name here'
          />
          <EditText
            value={email}
            marginTop={10}
            label='Email'
            isReadonly={true}
            placeholder='enter your email here'
          />
          <EditText
            onChangeText={setPhone}
            value={phone}
            marginTop={10}
            label='Phone Number'
            placeholder='enter your phone here'
          />
          <EditText
            onChangeText={setAddress}
            value={address}
            marginTop={10}
            label='Address'
            placeholder='enter your address here'
          />

          <Button
            onPress={onUpdateProfile}
            marginTop={20}
            title='Update'
          />

          <Button
            marginTop={20}
            title='Cancel'
            onPress={() => {
              navigation.goBack()
            }}
          />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    padding: 16,
    marginTop: 20,
  },
})

export default Profile
