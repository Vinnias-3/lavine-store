import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'customer', phone: '' });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!form.username || !form.email || !form.password) {
      Alert.alert('Error', 'Username, email, and password are required');
      return;
    }
    setLoading(true);
    try {
      await register(form);
    } catch (e) {
      Alert.alert('Registration Failed', e.response?.data?.error || 'Try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🚀</Text>
          <Text style={styles.title}>Create Account</Text>
        </View>
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Username" value={form.username} onChangeText={(t) => setForm({...form, username: t})} autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Email" value={form.email} onChangeText={(t) => setForm({...form, email: t})} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" value={form.password} onChangeText={(t) => setForm({...form, password: t})} secureTextEntry />
          <TextInput style={styles.input} placeholder="Phone (e.g. +254700000000)" value={form.phone} onChangeText={(t) => setForm({...form, phone: t})} keyboardType="phone-pad" />
          <Text style={styles.label}>I am a:</Text>
          <View style={styles.roleRow}>
            {['customer', 'restaurant', 'rider'].map((role) => (
              <TouchableOpacity key={role} style={[styles.roleBtn, form.role === role && styles.roleBtnActive]} onPress={() => setForm({...form, role})}>
                <Text style={[styles.roleText, form.role === role && styles.roleTextActive]}>{role.charAt(0).toUpperCase() + role.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Register'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.link}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B00', padding: 20 },
  logoContainer: { alignItems: 'center', marginTop: 60, marginBottom: 30 },
  logo: { fontSize: 50 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  form: { backgroundColor: '#fff', borderRadius: 16, padding: 24 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 14, fontSize: 16, marginBottom: 12 },
  label: { fontSize: 14, color: '#666', marginBottom: 8 },
  roleRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  roleBtn: { flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', alignItems: 'center' },
  roleBtnActive: { backgroundColor: '#FF6B00', borderColor: '#FF6B00' },
  roleText: { fontSize: 13, color: '#666' },
  roleTextActive: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#FF6B00', padding: 16, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  link: { textAlign: 'center', marginTop: 16, color: '#FF6B00', fontSize: 14 },
});
