import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import ResetPassword from '../screens/ResetPassword';
import ForgotPassword from '../screens/ForgotPassword';

const Stack = createNativeStackNavigator();

export default function AuthStack({ setUserToken }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Pass setUserToken to Login */}
      <Stack.Screen name="Login">
        {props => <Login {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      {/* Signup doesn’t need it if it just registers, but you can pass it too */}
      <Stack.Screen name="Signup">
        {props => <Signup {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
    </Stack.Navigator>
  );
}
