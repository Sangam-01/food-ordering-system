import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  FlatList,
  Image,
} from 'react-native'
import { useEffect, useState } from 'react'
import FoodListItem from '../components/FoodListItem'
import FoodGridItem from '../components/FoodGridItem'
import { getCatalog } from '../services/catalog'

function Catalog() {
  const [listingType, setListingType] = useState('list')
  const [items, setItems] = useState([])
  const [refreshing, setRefreshing] = useState(false)

  const loadFoodItems = async () => {
    const result = await getCatalog()
    console.log(result)
    if (result['status'] == 'success') {
      setItems(result['data'])
    } else {
      alert(result['error'])
    }
  }

  useEffect(() => {
    loadFoodItems()
  }, [])

  return (
    <View>
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          onPress={() => setListingType('list')}
          style={[
            styles.optionButton,
            {
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10,
              backgroundColor: listingType == 'list' ? '#f1b25d' : '#e6e6e6',
            },
          ]}
        >
          <Text style={styles.optionButtonText}>List</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setListingType('grid')}
          style={[
            styles.optionButton,
            {
              borderTopRightRadius: 10,
              borderBottomRightRadius: 10,
              backgroundColor: listingType == 'grid' ? '#f1b25d' : '#e6e6e6',
            },
          ]}
        >
          <Text style={styles.optionButtonText}>Grid</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        numColumns={listingType == 'list' ? 1 : 2}
        refreshing={refreshing}
        onRefresh={() => {
          setRefreshing(true)
          loadFoodItems()
          setRefreshing(false)
        }}
        data={items}
        key={listingType == 'list' ? 1 : 2}
        keyExtractor={(item) => item.fid}
        renderItem={({ item }) =>
          listingType == 'list' ? (
            <FoodListItem item={item} />
          ) : (
            <FoodGridItem item={item} />
          )
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  optionButton: {
    width: 100,
  },
  optionButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 5,
  },
})

export default Catalog
