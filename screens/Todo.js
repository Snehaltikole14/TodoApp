import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Animated,
  Alert,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from './todoSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useFocusEffect,
  useNavigation,
  DrawerActions,
} from '@react-navigation/native';

const TodoScreen = ({ setUserToken }) => {
  const [task, setTask] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState(null);

  const dispatch = useDispatch();
  const { todos, status } = useSelector(state => state.todo);
  const navigation = useNavigation();

  const addButtonScale = useRef(new Animated.Value(1)).current;
  const animatePressIn = () => {
    Animated.spring(addButtonScale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };
  const animatePressOut = () => {
    Animated.spring(addButtonScale, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      const fetchProfile = async () => {
        try {
          const token = await AsyncStorage.getItem('token');
          if (!token) {
            setUserToken(null);
            return;
          }
          const response = await fetch(
            'http://192.168.31.224:8080/api/auth/profile',
            {
              headers: { Authorization: `Bearer ${token}` },
            },
          );
          if (!response.ok) throw new Error('Failed to fetch profile');
          const data = await response.json();
          setUserName(data.name);
          setUserImage(data.profileImage);
        } catch (err) {
          console.error('Profile fetch error:', err);
        }
      };
      fetchProfile();
    }, [setUserToken]),
  );

  const saveTodo = () => {
    if (!task.trim()) return;
    if (editingTodo) {
      dispatch(deleteTodo(editingTodo.id)).then(() => dispatch(addTodo(task)));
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
    <View className="flex-1 bg-gray-50">
      {/* Profile Header */}
      <View className="bg-teal-500 px-6 pt-14 pb-6 flex-row items-center justify-between rounded-b-3xl">
        <View className="flex-row items-center">
          <TouchableOpacity
            className=" p-2 rounded-md"
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Text className="text-white font-bold text-2xl gap-6 mr-3 mt-1">☰</Text>
          </TouchableOpacity>
          {userImage ? (
            <Image
              source={{ uri: userImage }}
              className="w-16 h-16 rounded-full border-2 border-white"
            />
          ) : (
            <View className="w-16 h-16 rounded-full bg-red-800 justify-center items-center">
              <Text className="text-white font-bold text-2xl">
                {userName.charAt(0)?.toUpperCase()}
              </Text>
            </View>
          )}
          <View className="ml-4">
            <Text className="text-white font-bold text-xl">
              Hello, {userName}
            </Text>
            <Text className="text-teal-200 text-sm">
              Ready to manage your tasks?
            </Text>
          </View>
        </View>
      </View>

      {/* Todo Input */}
      <View className="px-6 mt-4">
        <TextInput
          placeholder="Add a new task..."
          className="bg-white rounded-xl px-4 py-3 shadow-md border border-gray-200"
          value={task}
          onChangeText={setTask}
        />
        <Animated.View style={{ transform: [{ scale: addButtonScale }] }}>
          <TouchableOpacity
            className="bg-teal-500 mt-3 py-3 rounded-xl items-center shadow-md"
            onPressIn={animatePressIn}
            onPressOut={animatePressOut}
            onPress={saveTodo}
          >
            <Text className="text-white font-bold text-lg">
              {editingTodo ? 'Update Task' : 'Add Task'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Filters */}
      {/* <View className="flex-row justify-around mt-4 px-6">
        {['all', 'pending', 'completed'].map(f => (
          <TouchableOpacity
            key={f}
            className={`px-4 py-2 rounded-full ${
              filter === f ? 'bg-teal-600' : 'bg-gray-300'
            }`}
            onPress={() => setFilter(f)}
          >
            <Text
              className={`${
                filter === f ? 'text-white font-bold' : 'text-gray-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View> */}

      {/* Todo List */}
      <FlatList
        data={filteredTodos}
        keyExtractor={item => item.id.toString()}
        className="mt-4 px-6"
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-200">
            <View className="flex-row items-center flex-1">
              <CheckBox
                value={item.completed}
                onValueChange={() => dispatch(toggleTodo(item.id))}
              />
              <TouchableOpacity
                onPress={() => dispatch(toggleTodo(item.id))}
                className="ml-3 flex-1"
              >
                <Text
                  className={`text-base ${
                    item.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-900'
                  }`}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => startEdit(item)}
                className="mr-3"
              >
                <Text className="text-green-500 text-lg">✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => dispatch(deleteTodo(item.id))}>
                <Text className="text-red-500 text-lg">🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Logout Button */}
      {/* <TouchableOpacity
        className="bg-red-500 absolute bottom-6 left-6 right-6 py-3 rounded-xl items-center shadow-md"
        onPress={handleLogout}
      >
        <Text className="text-white font-bold text-lg">Logout</Text>
      </TouchableOpacity> */}
    </View>
  );
};

export default TodoScreen;
