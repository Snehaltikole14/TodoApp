import React, { useRef, useState, createContext, useContext } from 'react';
import {
  Animated,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DRAWER_WIDTH = SCREEN_WIDTH * 0.7;

const SidebarContext = createContext();

export const useSidebar = () => useContext(SidebarContext);

export const SidebarProvider = ({ children }) => {
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const [isOpen, setIsOpen] = useState(false);

  const openSidebar = () => {
    setIsOpen(true);
    Animated.timing(translateX, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(translateX, {
      toValue: -DRAWER_WIDTH,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsOpen(false));
  };

  return (
    <SidebarContext.Provider value={{ openSidebar, closeSidebar }}>
      <View className="flex-1">
        {/* Sidebar Panel */}
        <Animated.View
          style={{ transform: [{ translateX }], width: DRAWER_WIDTH }}
          className="absolute left-0 top-0 bottom-0 bg-teal-600 p-5 z-50"
        >
          <Text className="text-white text-2xl font-bold mb-6">☰ Menu</Text>

          <TouchableOpacity onPress={closeSidebar} className="mb-3">
            <Text className="text-white text-lg">🏠 My Tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={closeSidebar} className="mb-3">
            <Text className="text-white text-lg">✅ Completed Tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={closeSidebar} className="mb-3">
            <Text className="text-white text-lg">👤 Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={closeSidebar} className="mb-3">
            <Text className="text-white text-lg">🔒 Change Password</Text>
          </TouchableOpacity>

          <View className="flex-1" />

          <TouchableOpacity onPress={closeSidebar} className="mt-5">
            <Text className="text-white font-bold text-lg">🚪 Logout</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Overlay */}
        {isOpen && (
          <Pressable
            className="absolute left-0 right-0 top-0 bottom-0 bg-black/40 z-40"
            onPress={closeSidebar}
          >
            <View className="flex-1" />
          </Pressable>
        )}

        {/* App content */}
        <View className="flex-1">{children}</View>
      </View>
    </SidebarContext.Provider>
  );
};
