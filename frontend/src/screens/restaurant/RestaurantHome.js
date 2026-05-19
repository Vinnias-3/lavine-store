import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';

export default function RestaurantHome() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders/');
      setOrders(data);
    } catch (e) {
      console.log('Failed to load orders');
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await API.post(`/orders/${orderId}/update_status/`, { status });
      fetchOrders();
    } catch (e) {
      console.log('Update failed');
    }
  };

  const statusColors = {
    pending: '#FFA500', confirmed: '#2196F3', preparing: '#9C27B0',
    ready: '#4CAF50', picked_up: '#00BCD4', delivered: '#8BC34A', cancelled: '#F44336',
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome, {user.username} 🏪</Text>
          <Text style={styles.subtitle}>Manage your orders</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.orderId}>Order #{item.id}</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusColors[item.status] || '#999' }]}>
                <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.customerName}>{item.customer_name}</Text>
            <Text style={styles.total}>KSh {item.total_price}</Text>
            <View style={styles.actions}>
              {item.status === 'pending' && (
                <TouchableOpacity style={styles.actionBtn} onPress={() => updateStatus(item.id, 'confirmed')}>
                  <Text style={styles.actionText}>Confirm</Text>
                </TouchableOpacity>
              )}
              {item.status === 'confirmed' && (
                <TouchableOpacity style={styles.actionBtn} onPress={() => updateStatus(item.id, 'preparing')}>
                  <Text style={styles.actionText}>Start Preparing</Text>
                </TouchableOpacity>
              )}
              {item.status === 'preparing' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#4CAF50' }]} onPress={() => updateStatus(item.id, 'ready')}>
                  <Text style={styles.actionText}>Mark Ready</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No orders yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#FF6B00', padding: 20, paddingTop: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#FFE0CC', marginTop: 4 },
  logoutBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  logoutText: { color: '#fff', fontWeight: '600' },
  card: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 14, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  customerName: { fontSize: 14, color: '#666' },
  total: { fontSize: 18, fontWeight: 'bold', color: '#FF6B00', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 12, gap: 8 },
  actionBtn: { backgroundColor: '#2196F3', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  actionText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
