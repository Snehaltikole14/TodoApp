import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChatScreen = ({ route }) => {
  const { taskId } = route.params || {};
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [userName, setUserName] = useState('');

  // Safety check
  if (!taskId) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Invalid task selected!</Text>
      </View>
    );
  }

  // Get username
  useEffect(() => {
    const getUserName = async () => {
      const token = await AsyncStorage.getItem('token');
      if (!token) return;
      const res = await fetch('http://192.168.31.224:8080/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUserName(data.name);
    };
    getUserName();
  }, []);

  // Subscribe to messages
  useEffect(() => {
    const unsubscribe = firestore()
      .collection('tasks')
      .doc(taskId)
      .collection('messages')
      .orderBy('createdAt', 'asc')
      .onSnapshot(snapshot => {
        const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMessages(msgs);
      });

    return () => unsubscribe();
  }, [taskId]);

  const sendMessage = async () => {
    if (!text.trim()) return;
    await firestore()
      .collection('tasks')
      .doc(taskId)
      .collection('messages')
      .add({
        text,
        user: userName,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
    setText('');
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.messageItem}>
            <Text style={{ fontWeight: 'bold' }}>{item.user}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Type a message"
          style={styles.input}
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={{ color: '#fff' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  messageItem: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
  sendButton: {
    backgroundColor: '#5bc0c7',
    padding: 10,
    borderRadius: 8,
    marginLeft: 5,
  },
});
