import { View, Text, StyleSheet } from 'react-native'

function OrderItem({ item }) {
  //   const statusColors = {
  //     pending: '#100301',
  //     cancelled: '#911e1d',
  //     delivered: '#1a8042',
  //     processing: '#1b1c1cff',
  //   }

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.date}>{item['odate']}</Text>
        <Text style={styles.amount}>Total Amount: ${item['total_amount']}</Text>
      </View>

      <View
        style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center' }}
      >
        <Text style={styles.status}>{item['status']}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    margin: 10,
    backgroundColor: '#f8debdff',
    borderRadius: 10,
    flexDirection: 'row',
    elevation: 5,
  },
  date: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  amount: {
    fontWeight: 'bold',
  },
  status: {
    backgroundColor: '#100301',
    color: 'white',
    padding: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
})

export default OrderItem
