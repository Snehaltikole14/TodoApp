import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

const ResetPassword = ({ navigation }) => {
  const [email, setEmail] = useState(''); // add email input
  const [otp, setOtp] = useState(''); // add OTP input
  const [newPassword, setNewPassword] = useState('');

  const handleResetPassword = async () => {
    if (!otp || !newPassword) {
      Alert.alert('Please fill all fields');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.31.224:8080/api/auth/reset-password',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp, newPassword }), // send all 3 fields
        },
      );

      const data = await response.json();
      Alert.alert(data.message);

      if (data.success) {
        navigation.navigate('Login'); // go back to login after success
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Something went wrong!');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
        style={styles.logo}
      />
      <Text style={styles.title}>Reset Password</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>Reset Password</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cfe8e8ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 190,
    height: 200,
    position: 'absolute',
    top: 1,
    right: 200,
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 30, marginTop: 300 },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
    marginBottom: 300,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
