import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity,Alert } from 'react-native';
import { useTheme } from '../ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';


const SettingsScreen = ({setUserToken}) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

   const handleLogout = async () => {
     Alert.alert('Confirm Logout', 'Are you sure you want to logout?', [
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


  return (
    <View className={`flex-1 p-5 ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <Text
        className={`text-lg font-bold mb-6 ${
          isDarkMode ? 'text-white' : 'text-black'
        }`}
      >
        Settings
      </Text>

      {/* Dark Mode Toggle */}
      <View
        className="flex-row justify-between items-center mb-4 p-3 rounded-lg"
        style={{ backgroundColor: isDarkMode ? '#1f2937' : '#f3f4f6' }}
      >
        <Text
          className={`text-base font-medium ${
            isDarkMode ? 'text-gray-200' : 'text-gray-800'
          }`}
        >
          Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={toggleTheme}
          trackColor={{ false: '#767577', true: '#34d399' }}
          thumbColor={isDarkMode ? '#059669' : '#f4f3f4'}
        />
      </View>

      {/* Notifications Toggle */}
      <View
        className="flex-row justify-between items-center mb-4 p-3 rounded-lg"
        style={{ backgroundColor: isDarkMode ? '#1f2937' : '#f3f4f6' }}
      >
        <Text
          className={`text-base font-medium ${
            isDarkMode ? 'text-gray-200' : 'text-gray-800'
          }`}
        >
          Notifications
        </Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#767577', true: '#34d399' }}
          thumbColor={notificationsEnabled ? '#059669' : '#f4f3f4'}
        />
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        className="bg-red-500 p-3 rounded-xl mt-6"
        onPress={handleLogout}
      >
        <Text className="text-white text-center font-semibold">Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettingsScreen;
