import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppDrawer from './AppDrawer'; // Drawer includes MainTabs inside it
import ChatScreen from '../screens/ChatScreen';
import Dashboard from '../screens/DashboardModal';
import TaskOverview from '../screens/TaskOverview';
import TaskListTabs from '../screens/TaskListTabs';
import ForgotPassword from '../screens/ForgotPassword';
import SettingsScreen from '../screens/SettingsScreen';
import PaymentScreen from '../screens/PaymentScreen';

const Stack = createNativeStackNavigator();

export default function AppStack({ setUserToken }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 👇 AppDrawer is the main entry point now */}
      <Stack.Screen name="AppDrawer">
        {props => <AppDrawer {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      {/* 👇 These are extra stack screens (outside Drawer) */}
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="TaskOverview" component={TaskOverview} />
      <Stack.Screen name="SettingsScreen">
        {props => <SettingsScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      <Stack.Screen
        name="TaskListTabs"
        component={TaskListTabs}
        options={{ headerShown: true, title: 'Tasks' }}
      />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
    </Stack.Navigator>
  );
}
