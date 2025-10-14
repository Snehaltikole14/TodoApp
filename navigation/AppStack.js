import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import ChatScreen from '../screens/ChatScreen';
import Dashboard from '../screens/DashboardModal';

const Stack = createNativeStackNavigator();

export default function AppStack({ setUserToken }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 👇 MainTabs contains Home, Todo, and Profile (with bottom bar) */}
      <Stack.Screen name="MainTabs">
        {props => <MainTabs {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      {/* 👇 These are separate screens you can navigate to from anywhere */}
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
    </Stack.Navigator>
  );
}
