import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../ThemeContext';

const ProfileScreen = ({ setUserToken }) => {
  const navigation = useNavigation();
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState('');
  const { isDarkMode } = useTheme();
  
  useFocusEffect(
    useCallback(() => {
      const fetchProfile = async () => {
        setLoading(true);
        try {
          const t = await AsyncStorage.getItem('token');
          if (!t) {
            setUserToken(null);
            setLoading(false);
            return;
          }
          setToken(t);

          const response = await fetch(
            'http://192.168.31.224:8080/api/auth/profile',
            { headers: { Authorization: `Bearer ${t}` } },
          );

          if (!response.ok) throw new Error('Failed to fetch profile');

          const data = await response.json();
          setUserName(data.name || 'User');
          setUserEmail(data.email || 'email@example.com');
          setUserImage(data.profileImage);
          setUserId(data.id);
        } catch (err) {
          console.error('Profile fetch error:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchProfile();
    }, [setUserToken]),
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#4ade80" />
        <Text className="mt-2 text-gray-500">Loading profile...</Text>
      </View>
    );
  }

  return (
    <View className={`flex-1 ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Header */}
      <View className="bg-teal-600 h-56 justify-center items-center rounded-b-3xl">
        {userImage ? (
          <Image
            source={{ uri: userImage }}
            className="w-24 h-24 rounded-full border-2 border-white"
          />
        ) : (
          <View className="w-24 h-24 rounded-full bg-red-800 justify-center items-center">
            <Text className="text-white font-bold text-3xl">
              {userName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <Text className="text-white font-bold text-xl mt-3">{userName}</Text>
        <Text className="text-white text-sm mt-1">{userEmail}</Text>
      </View>

      {/* Edit Profile Button */}
      <View className="items-center mt-6">
        <TouchableOpacity
          className="px-6 py-2 rounded-md border border-gray-200 bg-white shadow-sm"
          onPress={() =>
            navigation.navigate('EditProfileScreen', { userId, token })
          }
        >
          <Text className="text-green-600 font-semibold">Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Options */}
      <View className="mt-8 mx-4 bg-white rounded-2xl p-4 shadow-sm">
        <TouchableOpacity
          className="flex-row items-center justify-between py-4 border-b border-gray-100"
          onPress={() =>
            navigation.navigate('SettingsScreen', { userId, token })
          }
        >
          <Text className="text-base">Settings</Text>
          <Text className="text-gray-400">›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-row items-center justify-between py-4"
          onPress={() =>
            navigation.navigate('ChangePassword', { userId, token })
          }
        >
          <Text className="text-base">Change Password</Text>
          <Text className="text-gray-400">›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileScreen;
