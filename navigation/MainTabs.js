import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Home from '../screens/Home';
import Todo from '../screens/Todo';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs({ setUserToken }) {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          console.log('❌ No token found');
          setUserToken(null);
          return;
        }

        // 🔍 Validate token format (should contain 2 dots)
        if ((token.match(/\./g) || []).length !== 2) {
          console.log('❌ Invalid JWT format');
          setUserToken(null);
          return;
        }

        // ✅ Fetch user profile from backend
        const res = await fetch('http://192.168.31.224:8080/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          console.log('❌ Failed to fetch user:', res.status);
          Alert.alert('Error', 'Unable to fetch user profile');
          setUserToken(null);
          return;
        }

        const data = await res.json();
        console.log('✅ User profile fetched:', data);
        setUserProfile(data);
        await AsyncStorage.setItem('user', JSON.stringify(data));
      } catch (err) {
        console.error('⚠️ Error fetching profile:', err);
        Alert.alert('Error', 'Unable to fetch user');
      }
    };

    fetchProfile();
  }, []);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          elevation: 5,
        },
        tabBarIcon: ({ focused, size }) => {
          let iconUri;

          if (route.name === 'Home') {
            iconUri = focused
              ? 'https://cdn-icons-png.flaticon.com/512/1946/1946436.png'
              : 'https://cdn-icons-png.flaticon.com/512/1946/1946488.png';
          } else if (route.name === 'Todo') {
            iconUri = focused
              ? 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png'
              : 'https://cdn-icons-png.flaticon.com/512/1828/1828919.png';
          } else if (route.name === 'Profile') {
            if (userProfile?.profileImage) {
              return (
                <Image
                  source={{ uri: userProfile.profileImage }}
                  style={{
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    borderWidth: focused ? 2 : 0,
                    borderColor: focused ? '#007bff' : 'transparent',
                  }}
                />
              );
            }
            iconUri = 'https://cdn-icons-png.flaticon.com/512/747/747376.png';
          }

          return (
            <Image
              source={{ uri: iconUri }}
              style={{ width: size, height: size }}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Todo">
        {props => <Todo {...props} setUserToken={setUserToken} />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {props => <ProfileScreen {...props} setUserToken={setUserToken} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
