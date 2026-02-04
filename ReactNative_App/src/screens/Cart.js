import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { useEffect, useState } from 'react'
import CartItem from '../components/CartItem'
import { useDispatch, useSelector } from 'react-redux'
import { clear, removeFromCart, updateQuantity } from '../slices/cartSlice'
import { placeOrder } from '../services/order'

function Cart() {
  const items = useSelector((state) => state.cart.items)
  const [totalPrice, setTotalPrice] = useState(0)

  // get dispatcher
  const dispatch = useDispatch()

  const onQuantityChange = (item, newQuantity) => {
    // check if the newQuantity is 0 then remove the item from collection
    if (newQuantity == 0) {
      dispatch(removeFromCart(item))
    } else {
      dispatch(updateQuantity({ item, quantity: newQuantity }))
    }
  }

  const onCheckout = async () => {
    const result = await placeOrder(totalPrice, items)
    if (result['status'] == 'success') {
      alert('placed your order')
      dispatch(clear())
    } else {
      alert(result['error'])
    }
  }

  useEffect(() => {
    let totalPrice = 0
    for (const item of items) {
      totalPrice += item['price'] * item['quantity']
    }
    setTotalPrice(totalPrice)
  }, [items])

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        {items.length == 0 ? (
          <Text style={styles.emptyMessage}>No Items in the cart</Text>
        ) : (
          <View>
            <FlatList
              data={items}
              keyExtractor={(item) => item.fid}
              renderItem={({ item }) => {
                console.log(`item = >`, item)
                return (
                  <CartItem
                    onQuantityChange={onQuantityChange}
                    item={item}
                  />
                )
              }}
            />
          </View>
        )}

        {/* Checkout view */}
        {items.length > 0 && (
          <View style={styles.checkoutContainer}>
            <Text style={styles.totalAmount}>Total Price: ${totalPrice}</Text>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={onCheckout}
            >
              <Text style={styles.checkoutButtonTitle}>Checkout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  checkoutContainer: {
    padding: 20,
    backgroundColor: '#e6e6e6',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#100301',
  },
  checkoutButton: {
    padding: 10,
    backgroundColor: '#1a8042',
    borderRadius: 10,
    elevation: 3,
  },
  checkoutButtonTitle: {
    color: 'white',
  },
  emptyMessage: {
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
    margin: 20,
  },
})

export default Cart
