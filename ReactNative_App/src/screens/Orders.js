import { FlatList, StyleSheet, View, Text } from 'react-native'
import { useEffect, useState } from 'react'
import OrderItem from '../components/OrderItem'
import { getOrders } from '../services/order'

function Orders() {
  const [items, setItems] = useState([])
  const [refreshing, setRefreshing] = useState(false)

  const loadOrders = async () => {
    const result = await getOrders()
    if (result['status'] == 'success') {
      setItems(result['data'])
    } else {
      alert(result['error'])
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  return (
    <View>
      {items.length == 0 ? (
        <Text style={styles.emptyMessage}>
          There are no orders at the moment
        </Text>
      ) : (
        <FlatList
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true)
            loadOrders()
            setRefreshing(false)
          }}
          data={items}
          keyExtractor={(item) => item.oid}
          renderItem={({ item }) => <OrderItem item={item} />}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  emptyMessage: {
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
    margin: 20,
  },
})

export default Orders
