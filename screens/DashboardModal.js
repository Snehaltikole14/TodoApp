import React, { useEffect, useState, forwardRef } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Modalize } from 'react-native-modalize';
import { ScrollView } from 'react-native-gesture-handler';

const DashboardModal = forwardRef((props, ref) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          Alert.alert('Error', 'You are not logged in');
          setLoading(false);
          return;
        }

        // Fetch user profile
        const profileRes = await fetch(
          'http://192.168.31.224:8080/api/auth/profile',
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (!profileRes.ok) {
          const text = await profileRes.text();
          console.error('Profile fetch failed:', profileRes.status, text);
          Alert.alert('Error', 'Failed to fetch profile');
          setLoading(false);
          return;
        }

        const userData = await profileRes.json();
        setUser(userData);

        // Fetch todos
        const todoRes = await fetch('http://192.168.31.224:8080/api/todo', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!todoRes.ok) {
          const text = await todoRes.text();
          console.error('Todos fetch failed:', todoRes.status, text);
          Alert.alert('Error', 'Failed to fetch todos');
          setLoading(false);
          return;
        }

        const todosData = await todoRes.json();
        setTodos(todosData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        Alert.alert('Error', 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <Modalize ref={ref} adjustToContentHeight>
        <ActivityIndicator style={{ margin: 50 }} size="large" />
      </Modalize>
    );

  return (
    <Modalize ref={ref} adjustToContentHeight>
      <View style={styles.container}>
        {user && (
          <View style={styles.userInfo}>
            {user.photo ? (
              <Image source={{ uri: user.photo }} style={styles.userPhoto} />
            ) : null}
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        )}

        <View style={styles.todosSummary}>
          <Text style={styles.summaryTitle}>Your Todos</Text>
          <Text>Total: {todos.length}</Text>
          <Text>Completed: {todos.filter(t => t.completed).length}</Text>
          <Text>Pending: {todos.filter(t => !t.completed).length}</Text>
        </View>

        <FlatList
          data={todos}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.todoItem}>
              <Text style={{ fontWeight: item.completed ? 'normal' : 'bold' }}>
                {item.title}
              </Text>
              <Text>{item.completed ? '✅ Completed' : '⏳ Pending'}</Text>
            </View>
          )}
          scrollEnabled={false} // ✅ this disables FlatList's internal scroll
        />
      </View>
    </Modalize>
  );
});

export default DashboardModal;

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f2f2f2' },
  userInfo: { alignItems: 'center', marginBottom: 20 },
  userPhoto: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  userName: { fontSize: 20, fontWeight: 'bold' },
  userEmail: { fontSize: 14, color: '#555' },
  todosSummary: { marginBottom: 20 },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  todoItem: {
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
