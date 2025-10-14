import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      setMessage('Please enter your email!');
      setSuccess(false);
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.31.224:8080/api/auth/forgot-password',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        },
      );

      const data = await response.json();
      const msg =
        data?.message || data?.authResponse?.message || 'Something went wrong!';
      const isSuccess = data?.success || data?.authResponse?.success || false;

      setMessage(msg);
      setSuccess(isSuccess);

      if (isSuccess) {
        setTimeout(() => navigation.navigate('ResetPassword'), 1500);
      }
    } catch (error) {
      console.error(error);
      setMessage('Something went wrong!');
      setSuccess(false);
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#E6F7F9] p-5">
      {/* Logo */}
      <Image
        source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
        className="w-48 h-48 absolute top-0 right-48"
      />

      {/* Title */}
      <Text className="text-2xl font-bold mb-10 ">Forgot Password</Text>

      {/* Email Input */}
      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="w-full border border-gray-300 rounded-md p-3 bg-white mb-4"
      />

      {/* Send OTP Button */}
      <TouchableOpacity
        className="bg-blue-600 w-full rounded-md p-3 items-center mb-4"
        onPress={handleForgotPassword}
      >
        <Text className="text-white font-bold">Send OTP</Text>
      </TouchableOpacity>

      {/* Alert Message */}
      {message ? (
        <View
          className={`w-full p-3 rounded-md mt-2 ${
            success ? 'bg-green-200' : 'bg-red-200'
          }`}
        >
          <Text
            className={`text-center font-bold ${
              success ? 'text-green-800' : 'text-red-800'
            }`}
          >
            {message}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default ForgotPassword;
