import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  Image,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from './todoSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styled } from 'nativewind';

const TodoScreen = ({ setUserToken }) => {
  const [task, setTask] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const dispatch = useDispatch();
  const { todos, status } = useSelector(state => state.todo);
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState(null);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  // Fetch username and profile image
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          setUserToken(null);
          return;
        }

        const profileRes = await fetch(
          'http://192.168.31.224:8080/api/auth/profile',
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const profileData = await profileRes.json();

        setUserName(profileData.name);
        setUserImage(profileData.profileImage); // 👈 assuming API returns imageUrl field
        dispatch(fetchTodos());
      } catch (err) {
        console.error(err);
        Alert.alert('Error', err.message);
      }
    };
    fetchData();
  }, [dispatch]);

  const saveTodo = () => {
    if (!task.trim()) return;

    if (editingTodo) {
      dispatch(deleteTodo(editingTodo.id)).then(() => {
        dispatch(addTodo(task));
      });
      setEditingTodo(null);
    } else {
      dispatch(addTodo(task));
    }
    setTask('');
  };

  const startEdit = todo => {
    setTask(todo.title);
    setEditingTodo(todo);
  };

  const handleLogout = async () => {
    Alert.alert('Confirm Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('token');
          setUserToken(null);
        },
      },
    ]);
  };

  const filteredTodos =
    filter === 'all'
      ? todos
      : filter === 'pending'
      ? todos.filter(t => !t.completed)
      : todos.filter(t => t.completed);

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="items-center bg-teal-600 h-56 w-full px-5">
        <Image
          source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
          className="w-52 h-52 absolute top-0 right-44"
        />
        {userImage ? (
          <Image
            source={{ uri: userImage }}
            className="w-20 h-20 rounded-full mt-20 border-2 border-white"
          />
        ) : (
          <View className="w-20 h-20 rounded-full bg-red-800 justify-center items-center mt-20">
            <Text className="text-white font-bold text-2xl">
              {userName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <Text className="text-white font-bold text-xl mt-2">
          Hello {userName}
        </Text>
      </View>

      {/* Input */}
      <View className="bg-teal-100">
        <TextInput
          placeholder="Enter a task"
          className="border border-gray-400 rounded-lg mb-10 h-12 w-80 self-center mt-5 px-3"
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity
          className="bg-teal-400 p-3 rounded-lg items-center mb-3 h-12 w-80 self-center  "
          onPress={saveTodo}
        >
          <Text className="text-white font-bold text-lg">
            {editingTodo ? 'Update Task' : 'Add Task'}
          </Text>
        </TouchableOpacity>

        {/* Filter Buttons */}
        <View className="flex-row justify-around my-3">
          {['all', 'pending', 'completed'].map(f => (
            <TouchableOpacity
              key={f}
              className={`px-3 py-2 rounded-md ${
                filter === f ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              onPress={() => setFilter(f)}
            >
              <Text
                className={`${
                  filter === f ? 'text-white font-bold' : 'text-black'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Todo List */}
        {status === 'loading' ? (
          <Text className="text-center mt-5 text-gray-600">Loading...</Text>
        ) : (
          <FlatList
            data={filteredTodos}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <View className="flex-row items-center my-1 p-3 bg-white rounded-lg h-12 w-80 self-center border border-gray-200">
                <CheckBox
                  value={item.completed}
                  onValueChange={() => dispatch(toggleTodo(item.id))}
                />
                <TouchableOpacity
                  onPress={() => dispatch(toggleTodo(item.id))}
                  className="flex-1"
                >
                  <Text
                    className={`text-base ${
                      item.completed
                        ? 'line-through text-gray-500'
                        : 'text-black'
                    }`}
                  >
                    {item.title}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => startEdit(item)}>
                  <Text className="text-green-600 mr-2 text-lg">✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => dispatch(deleteTodo(item.id))}>
                  <Text className="text-red-600 text-lg">❌</Text>
                </TouchableOpacity>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}

        {/* Logout Button */}
        <TouchableOpacity
          className="bg-red-600 rounded-lg items-center h-8 w-28 ml-32 mb-6 mx-30 absolute bottom-5 "
          onPress={handleLogout}
        >
          <Text className="text-white font-bold text-lg">Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoScreen;
