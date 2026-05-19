import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';

export default function RiderHome() {
  const { user, logout } = useAuth();
  const [deliveries, setDeliveries] = useState([]);

  useEffect(() => {
    fetchDeliveries();
    const interval = setInterval(fetchDeliveries, 15000);
    return () => clearInterval(interval);
  }, []);

  const fetchDeliveries = async () => {
    try {
      const { data } = await API.get('/delivery/');
      setDeliveries(data);
    } catch (e) {
      console.log('Failed to load deliveries');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.post(`/delivery/${id}/update_status/`, { status });
      fetchDeliveries();
    } catch (e) {
      console.log('Update failed');
    }
  };

  const statusColors = {
    assigned: '#FFA500', picked_up: '#2196F3', in_transit: '#9C27B0', delivered: '#4CAF50',
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Ready to ride, {user.username} 🛵</Text>
          <Text style={styles.subtitle}>Deliveries assigned to you</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={deliveries}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.deliveryId}>Delivery #{item.id}</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusColors[item.status] || '#999' }]}>
                <Text style={styles.statusText}>{item.status.replace('_', ' ').toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.orderRef}>Order #{item.order}</Text>
            <View style={styles.actions}>
              {item.status === 'assigned' && (
                <TouchableOpacity style={styles.actionBtn} onPress={() => updateStatus(item.id, 'picked_up')}>
                  <Text style={styles.actionText}>Picked Up</Text>
                </TouchableOpacity>
              )}
              {item.status === 'picked_up' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#9C27B0' }]} onPress={() => updateStatus(item.id, 'in_transit')}>
                  <Text style={styles.actionText}>Start Delivery</Text>
                </TouchableOpacity>
              )}
              {item.status === 'in_transit' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#4CAF50' }]} onPress={() => updateStatus(item.id, 'delivered')}>
                  <Text style={styles.actionText}>Delivered</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No deliveries assigned</Text>}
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
  deliveryId: { fontSize: 16, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  orderRef: { fontSize: 14, color: '#666', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 12, gap: 8 },
  actionBtn: { backgroundColor: '#2196F3', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  actionText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#999' },
});
