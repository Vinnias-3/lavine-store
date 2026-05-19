import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, TextInput } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';

export default function CustomerHome() {
  const { user, logout } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const { data } = await API.get('/restaurants/');
      setRestaurants(data);
    } catch (e) {
      console.log('Failed to load restaurants');
    }
  };

  const filtered = restaurants.filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user.username} 👋</Text>
          <Text style={styles.subtitle}>What are you craving today?</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <TextInput style={styles.searchBar} placeholder="🔍 Search restaurants..." value={search} onChangeText={setSearch} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.cardImage}>
              <Text style={{ fontSize: 40 }}>🍽️</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.description || 'Delicious food awaits!'}</Text>
              <Text style={styles.cardFee}>Delivery: KSh {item.delivery_fee}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No restaurants found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#FF6B00', padding: 20, paddingTop: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#FFE0CC', marginTop: 4 },
  logoutBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  logoutText: { color: '#fff', fontWeight: '600' },
  searchBar: { margin: 16, backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: 16, elevation: 2 },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 14, flexDirection: 'row', overflow: 'hidden', elevation: 2 },
  cardImage: { width: 90, height: 90, backgroundColor: '#FFF0E6', justifyContent: 'center', alignItems: 'center' },
  cardInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  cardDesc: { fontSize: 13, color: '#666', marginTop: 2 },
  cardFee: { fontSize: 13, color: '#FF6B00', fontWeight: '600', marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
