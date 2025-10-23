import React, { useEffect, useState } from 'react';
import { Platform, View, ActivityIndicator } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

import { store } from './store/store';
import { ThemeProvider } from './ThemeContext'; // ✅ your theme context
import AppStack from './navigation/AppStack';
import AuthStack from './navigation/AuthStack';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);

  /** ✅ Check user token once on startup */
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) setUserToken(token);
      setLoading(false);
    };
    checkToken();
  }, []);

  /** ✅ Create Android Notification Channel */
  const createAndroidChannel = async () => {
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'todo-channel',
        name: 'Todo Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  };

  /** ✅ Display local notification */
  const displayNotification = async (title, body) => {
    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId: 'todo-channel',
        smallIcon: 'ic_launcher',
        pressAction: { id: 'default' },
      },
    });
  };

  /** ✅ Request notification permission */
  const requestUserPermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const { PermissionsAndroid } = require('react-native');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) return false;
    }

    const authStatus = await messaging().requestPermission();
    return (
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL
    );
  };

  /** ✅ Register FCM token to backend */
  const registerFcmToken = async () => {
    const fcmToken = await messaging().getToken();
    console.log('FCM Token:', fcmToken);

    try {
      await fetch(
        'http://192.168.31.224:8080/api/notifications/register-token',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: fcmToken }),
        },
      );
      console.log('Token registered on backend');
    } catch (err) {
      console.log('Error sending token:', err);
    }
  };

  /** ✅ Initialize notifications and FCM */
  useEffect(() => {
    const initializeApp = async () => {
      await createAndroidChannel();

      const permissionGranted = await requestUserPermission();
      if (permissionGranted) await registerFcmToken();

      await displayNotification('Welcome!', 'This is a local notification');

      const unsubscribeOnMessage = messaging().onMessage(
        async remoteMessage => {
          const title = remoteMessage.notification?.title ?? 'Todo App';
          const body =
            remoteMessage.notification?.body ??
            remoteMessage.data?.body ??
            'You have a notification';
          await displayNotification(title, body);
        },
      );

      return () => unsubscribeOnMessage();
    };

    initializeApp();
  }, []);

  /** ✅ Show loading indicator */
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  /** ✅ Return wrapped app */
  return (
    <Provider store={store}>
      <ThemeProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <NavigationContainer>
            {userToken ? (
              <AppStack setUserToken={setUserToken} />
            ) : (
              <AuthStack setUserToken={setUserToken} />
            )}
          </NavigationContainer>
        </GestureHandlerRootView>
      </ThemeProvider>
    </Provider>
  );
}
