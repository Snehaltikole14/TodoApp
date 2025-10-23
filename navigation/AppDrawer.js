import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MainTabs from './MainTabs';
import SettingsScreen from '../screens/SettingsScreen';
import ChangePassword from '../screens/ChangePassword';
import EditProfileScreen from '../screens/EditProfileScreen';
import TaskListTabs from '../screens/TaskListTabs';
import Home from '../screens/Home';
import UserInfo from '../screens/UserInfo';
import PaymentScreen from '../screens/PaymentScreen';



const Drawer = createDrawerNavigator();

// Custom Drawer Content
function CustomDrawerContent({ navigation, setUserToken }) {
 
  const scaleValue = new Animated.Value(1);

  

  // Logout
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

  // Press animation
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <DrawerContentScrollView style={styles.drawerContainer}>
      {/* Profile Section */}
      <UserInfo />

      {/* Drawer Items */}
      <View style={styles.menuContainer}>
        <DrawerItem
          label="Home"
          icon={({ size }) => <Ionicons name="home" size={24} color="#000" />}
          onPress={() => navigation.navigate('Home')}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Add Todo"
          icon={({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          )}
          onPress={() => navigation.navigate('MainTabs', { screen: 'Todo' })}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Tasks"
          icon={({ color, size }) => (
            <Ionicons name="checkmark-done-outline" size={size} color={color} />
          )}
          onPress={() =>
            navigation.navigate('TaskListTabs', { screen: 'Completed' })
          }
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Profile"
          icon={({ color, size }) => (
            <Ionicons name="person-circle-outline" size={size} color={color} />
          )}
          onPress={() => navigation.navigate('EditProfileScreen')}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Settings"
          icon={({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          )}
          onPress={() => navigation.navigate('SettingsScreen')}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Payment"
          icon={({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          )}
          onPress={() => navigation.navigate('PaymentScreen')}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Change Password"
          icon={({ color, size }) => (
            <Ionicons name="lock-closed-outline" size={size} color={color} />
          )}
          onPress={() => navigation.navigate('ChangePassword', { userId })}
          labelStyle={styles.drawerLabel}
        />
      </View>

      {/* Logout Button */}
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleLogout}
          style={styles.logoutButton}
        >
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </Animated.View>
    </DrawerContentScrollView>
  );
}

// Drawer Navigator
export default function AppDrawer({ setUserToken }) {
  return (
    <Drawer.Navigator
      screenOptions={({ navigation }) => ({
        headerShown: false,
        headerTitle: '',
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.toggleDrawer()}
            style={{ marginLeft: 15 }}
          >
            <Ionicons name="menu" size={28} color="white" />
          </TouchableOpacity>
        ),
        headerStyle: { backgroundColor: '#14b8a6' },
      })}
      drawerContent={props => (
        <CustomDrawerContent {...props} setUserToken={setUserToken} />
      )}
    >
      <Drawer.Screen name="MainTabs" component={MainTabs} />
      <Drawer.Screen
        name="EditProfileScreen"
        component={EditProfileScreen}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Edit Profile',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: '#14b8a6' },
        })}
      />

      <Drawer.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Setting',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: '#14b8a6' },
        })}
      />

      <Drawer.Screen
        name="PaymentScreen"
        component={PaymentScreen}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Payment',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: '#14b8a6' },
        })}
      />
      <Drawer.Screen
        name="TaskListTabs"
        component={TaskListTabs}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Tasks',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: '#14b8a6' },
        })}
      />
      <Drawer.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Change Password',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: '#14b8a6' },
        })}
      />

      <Drawer.Screen name="Home" component={Home} />
    </Drawer.Navigator>
  );
}

// Styles
const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  profileSection: {
    backgroundColor: '#14b8a6',
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#e5e7eb',
  },
  profileName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  menuContainer: {
    flex: 1,
    marginTop: 10,
  },
  drawerLabel: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 12,
    borderRadius: 10,
    elevation: 4, // for Android shadow
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
});
