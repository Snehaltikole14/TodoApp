import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import MainTabs from './MainTabs';
import ProfileScreen from '../screens/ProfileScreen';

const Drawer = createDrawerNavigator();

function CustomDrawerContent({ navigation }) {
  return (
    <DrawerContentScrollView>
      <DrawerItem
        label="Home"
        onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
      />
      <DrawerItem
        label="All Tasks"
        onPress={() =>
          navigation.navigate('MainTabs', {
            screen: 'Todo',
            params: { filter: 'all' },
          })
        }
      />
      <DrawerItem
        label="Pending Tasks"
        onPress={() =>
          navigation.navigate('MainTabs', {
            screen: 'Todo',
            params: { filter: 'pending' },
          })
        }
      />
      <DrawerItem
        label="Completed Tasks"
        onPress={() =>
          navigation.navigate('MainTabs', {
            screen: 'Todo',
            params: { filter: 'completed' },
          })
        }
      />
      <DrawerItem
        label="Profile"
        onPress={() => navigation.navigate('Profile')}
      />
    </DrawerContentScrollView>
  );
}

export default function AppDrawer({ setUserToken }) {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="MainTabs">
        {props => <MainTabs {...props} setUserToken={setUserToken} />}
      </Drawer.Screen>
      <Drawer.Screen name="Profile">
        {props => <ProfileScreen {...props} setUserToken={setUserToken} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}
