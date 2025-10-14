import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation, setUserToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.31.224:8080/api/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        },
      );
      const data = await response.json();

      if (data.success && data.token) {
        await AsyncStorage.setItem('token', data.token);
        setUserToken(data.token);
        Alert.alert('Success 🎉', data.message);
      } else {
        Alert.alert('Login Failed', data.message);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong. Please try again');
    }
  };

  return (
    <View className="flex-1 bg-[#E6F7F9] justify-center items-center p-5">
      {/* Logo */}
      <Image
        source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
        className="w-48 h-48 absolute top-2 right-44 resize-contain"
      />

      {/* Header */}
      <Text className="text-2xl font-bold text-[#2575fc] mb-6 mt-20">
        Welcome Back
      </Text>

      {/* Input Fields */}
      <TextInput
        className="w-full border border-gray-300 rounded-xl p-4 mb-3 bg-white text-base"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <View className="w-full relative">
        <TextInput
          className="w-full border border-gray-300 rounded-xl p-4 mb-3 bg-white text-base"
          placeholder="Password"
          value={password}
          secureTextEntry={!visible}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          className="absolute right-4 top-4"
          onPress={() => setVisible(!visible)}
        >
          <Text>{visible ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        className="bg-[#5bc0c7ff] w-full p-4 rounded-xl items-center mt-3"
        onPress={handleLogin}
      >
        <Text className="text-white text-lg font-bold">Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text className="text-blue-600 mt-2">Forgot Password?</Text>
      </TouchableOpacity>

      {/* SignUp Link */}
      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text className="mt-4 text-gray-600 text-base">
          Don’t have an account?{' '}
          <Text className="text-[#2575fc] font-bold">Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;
