import {
  FlatList,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native'
import Header from '../components/Header'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useContext } from 'react'
import { AuthContext } from '../../App'
const arrowImage = require('../../assets/chevron.png')

function Settings({ navigation }) {
  const { setUser } = useContext(AuthContext)

  const menus = [
    { id: 1, title: 'Profile' },
    { id: 2, title: 'Update Password' },

    { id: 100, title: 'Logout' },
  ]

  const renderItem = (item) => {
    const onSelectItem = async () => {
      if (item['id'] == 100) {
        // logout
        await AsyncStorage.clear()
        setUser(null)
        // navigation.navigate('Signin')
      } else if (item['id'] == 1) {
        // profile screen
        navigation.push('Profile')
      } else if (item['id'] == 2) {
        // update password screen
        navigation.push('UpdatePassword')
      }
    }

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={onSelectItem}
      >
        <Text style={styles.itemTitle}>{item['title']}</Text>
        {item['id'] != 100 && (
          <Image
            source={arrowImage}
            style={styles.iconArrow}
          />
        )}
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={menus}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderItem(item)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    marginTop: 20,
  },

  itemContainer: {
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'lightgray',
    backgroundColor: '#ecc769',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontWeight: 400,
    fontSize: 17,
  },
  iconArrow: {
    width: 15,
    height: 15,
  },
})

export default Settings
