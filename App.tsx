import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

type Items = {
  id: number;
  name: string;
  expiration_date: Date;
  created_at: Date;
  quantity: number;
  category: string;
}

export default function App() {
  const [items, setItems] = useState<Items[]>([])
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    getItems()
  }, [])
  async function getItems() {
    const { data, error } = await supabase.from('items').select()
    if (error) {
      setError(error.message)
      return
    }
    setItems(data ?? [])
  }
  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error loading items: {error}</Text>
      </View>
    )
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.name}</Text>}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
