import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import React from 'react'
import { useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserInfo = (setUserToken) => {
 const [userName, setUserName] = useState('');
   const [userImage, setUserImage] = useState(null);
     const [userId, setUserId] = useState(null);
       const [loading, setLoading] = useState(true);
       const [token, setToken] = useState('');
        const [userEmail, setUserEmail] = useState(null);
     
  
 
   // Fetch profile when drawer opens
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
  <View className="bg-teal-500 px-6 pt-10 pb-2 flex-row items-center justify-between rounded-b-3xl">
          <View className="flex-row items-center">
            {userImage ? (
              <Image
                source={{ uri: userImage }}
                className="w-14 h-14 rounded-full border-2 border-white"
              />
            ) : (
              <View className="w-16 h-16 rounded-full bg-red-800 justify-center items-center">
                <Text className="text-white font-bold text-2xl">
                  {userName.charAt(0)?.toUpperCase()}
                </Text>
              </View>
            )}
            <View className="ml-4">
              <Text className="text-white font-bold text-xl">
               {userName}
              </Text>
             
            </View>
          </View>
          </View>
  );
}

export default UserInfo
