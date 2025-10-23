import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Home from '../screens/Home';
import Todo from '../screens/Todo';
import TaskOverview from '../screens/TaskOverview';
import ProfileScreen from '../screens/ProfileScreen';

import CheckBox from '@react-native-community/checkbox';


const Tab = createBottomTabNavigator();

const MainTabs = ({ setUserToken, drawerNav }) => {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          setUserToken(null);
          return;
        }

        const res = await fetch('http://192.168.31.224:8080/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch profile');

        const data = await res.json();
        setUserProfile(data);
        await AsyncStorage.setItem('user', JSON.stringify(data));
      } catch (err) {
        console.error('Error fetching profile:', err);
        Alert.alert('Error', 'Unable to fetch user profile');
      }
    };

    fetchProfile();
  }, []);

  const updateUserProfile = updatedProfile => {
    setUserProfile(updatedProfile);
    AsyncStorage.setItem('user', JSON.stringify(updatedProfile));
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          position: 'absolute',
          elevation: 5,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Tasks':
              iconName = focused ? 'list' : 'list-outline';
              break;
            case 'Todo':
              iconName = focused
                ? 'checkmark-circle'
                : 'checkmark-circle-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#34d399', // green
        tabBarInactiveTintColor: 'black',
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Tasks" component={TaskOverview} />
      <Tab.Screen name="Todo">
        {props => <Todo {...props} drawerNav={drawerNav} />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {props => (
          <ProfileScreen
            {...props}
            setUserToken={setUserToken}
            userProfile={userProfile}
            updateUserProfile={updateUserProfile}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default MainTabs;
