import React, { useEffect, useState } from 'react';
import { Platform, View, ActivityIndicator, Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { Provider } from 'react-redux';
import { store } from './store/store';



import AppStack from './navigation/AppStack';
import AuthStack from './navigation/AuthStack';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);


  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) setUserToken(token);
    };
    checkToken();
  }, []);
  /** Create Android Notification Channel (required for Android 8+) */
  const createAndroidChannel = async () => {
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'todo-channel',
        name: 'Todo Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  };

  /** Display local notification */
  const displayNotification = async (title, body) => {
    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId: 'todo-channel',
        smallIcon: 'ic_launcher', // Make sure this exists in android/app/src/main/res/mipmap
        pressAction: { id: 'default' }, // tap opens app
      },
    });
  };

  /** Request notification permissions  */
  const requestUserPermission = async () => {
    // Android 13+ requires runtime permission
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const { PermissionsAndroid } = require('react-native');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) return false;
    }

    //  Android permission for FCM
    const authStatus = await messaging().requestPermission();
    return (
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL
    );
  };

  /** Register FCM token on backend */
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



  /** Initialize app: load token, setup notifications */
  useEffect(() => {
    const initializeApp = async () => {
      // Load user token
      const token = await AsyncStorage.getItem('token');
      setUserToken(token);

      // Setup Android channel
      await createAndroidChannel();

      // Request permission
      const permissionGranted = await requestUserPermission();
      if (permissionGranted) {
        await registerFcmToken();
      }

      // Trigger local notification immediately
      await displayNotification(
        'Welcome!',
        'This is Local notification',
      );

      // Foreground push notifications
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

      setLoading(false);

      return () => unsubscribeOnMessage();
    };

    initializeApp();
  }, []);


  if (loading) {
    return (
      <View >
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          {userToken ? (
            <>
              <AppStack setUserToken={setUserToken} />
              {/* Example button to trigger local notification */}
            </>
          ) : (
            <AuthStack setUserToken={setUserToken} />
          )}
        </NavigationContainer>
      </GestureHandlerRootView>
    </Provider>
  );
}
