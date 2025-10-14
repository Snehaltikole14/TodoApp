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
import { styled } from 'nativewind';

const StyledTextInput = styled(TextInput);
const StyledTouchable = styled(TouchableOpacity);
const StyledText = styled(Text);
const StyledView = styled(View);
const StyledImage = styled(Image);

const Signup = ({ navigation, setUserToken }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please enter all fields');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.31.224:8080/api/auth/signup',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        },
      );
      const data = await response.json();

      if (data.success) {
        if (data.token) {
          await AsyncStorage.setItem('token', data.token);
          setUserToken(data.token);
        }
        Alert.alert('Success 🎉', data.message, [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login', { email }),
          },
        ]);
      } else {
        Alert.alert('Signup Failed', data.message);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong. Please try again');
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#E6F7F9] p-5">
      {/* Logo */}
      <Image
        source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
        className="w-48 h-48 absolute top-0 right-44 resize-contain"
      />

      {/* Header */}
      <Text className="text-3xl font-bold text-blue-600 mb-6 mt-20">
        Create Account
      </Text>

      {/* Input Fields */}
      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        className="w-full bg-white border border-gray-300 rounded-xl p-4 mb-3 text-base"
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        className="w-full bg-white border border-gray-300 rounded-xl p-4 mb-3 text-base"
      />
      <View className="w-full relative">
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!visible}
          className="w-full bg-white border border-gray-300 rounded-xl p-4 mb-3 text-base"
        />
        <TouchableOpacity
          className="absolute right-4 top-4"
          onPress={() => setVisible(!visible)}
        >
          <Text>{visible ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>

      {/* Signup Button */}
      <TouchableOpacity
        className="bg-[#5bc0c7ff] w-full rounded-xl p-4 items-center mt-3"
        onPress={handleSignup}
      >
        <Text className="text-white text-lg font-bold">Sign Up</Text>
      </TouchableOpacity>

      {/* Already have account */}
      <TouchableOpacity
        className="mt-5"
        onPress={() => navigation.navigate('Login')}
      >
        <Text className="text-gray-600 text-base">
          Already have an account?{' '}
          <Text className="text-blue-600 font-bold">Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Signup;
