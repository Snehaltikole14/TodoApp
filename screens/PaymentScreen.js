import React, { useState } from 'react';
import { View, TextInput, Alert, Pressable, Text } from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';

const PaymentScreen = () => {
  const [amount, setAmount] = useState('1'); // default ₹1

  const handlePayment = async () => {
    try {
      // Call backend to create order
      const response = await fetch(
        'http://192.168.31.224:8080/api/payment/create-order',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: parseInt(amount) }),
        },
      );
      const orderData = await response.json();

      var options = {
        description: 'Todo App Payment',
        image: 'https://yourapp.com/logo.png',
        currency: orderData.currency,
        key: 'rzp_test_RUUsLf5ulwr2cW', // replace with your test key
        amount: orderData.amount,
        order_id: orderData.id,
        name: 'Todo App',
        prefill: {
          email: 'test@example.com',
          contact: '9765013259',
          name: 'Test User',
        },
        theme: { color: '#53a20e' },
      };

      RazorpayCheckout.open(options)
        .then(data => {
          Alert.alert(
            'Payment Successful',
            `Payment ID: ${data.razorpay_payment_id}`,
          );
        })
        .catch(error => {
          Alert.alert('Payment Failed', `${error.description}`);
        });
    } catch (error) {
      console.log('Backend Error:', error);
      Alert.alert('Error', 'Failed to create order');
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-gray-100 p-5">
      <TextInput
        className="w-full border border-gray-300 rounded-lg p-3 mb-5 bg-white"
        placeholder="Enter amount in INR"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <Pressable
        className="w-full bg-green-500 rounded-lg p-3 items-center"
        onPress={handlePayment}
      >
        <Text className="text-white font-bold text-lg">Pay ₹{amount}</Text>
      </Pressable>
    </View>
  );
};

export default PaymentScreen;
