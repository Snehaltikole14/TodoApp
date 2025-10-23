// index.js


import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import 'react-native-reanimated';
import 'react-native-gesture-handler';

// Background / Quit push notifications
messaging().setBackgroundMessageHandler(async remoteMessage => {
  await notifee.displayNotification({
    title: remoteMessage.notification?.title ?? 'Todo App',
    body: remoteMessage.notification?.body ?? remoteMessage.data?.body ?? 'You have a notification',
    android: {
      channelId: 'todo-channel',
      smallIcon: 'ic_launcher',
      pressAction: { id: 'default' },
    },
  });
});

AppRegistry.registerComponent(appName, () => App);
