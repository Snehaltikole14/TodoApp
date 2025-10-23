import React from 'react';
import { View, Text, ScrollView, Image, Animated, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import UserInfo from './UserInfo';
import { styled } from 'nativewind';
import LinearGradient from 'react-native-linear-gradient';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const TasksOverview = ({ navigation }) => {
  const { todos } = useSelector(state => state.todo);

  const completedTasks = todos.filter(t => t.completed);
  const pendingTasks = todos.filter(t => !t.completed);
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = todos.filter(t => t.date === today);

  const boxes = [
    {
      title: 'All Tasks',
      count: todos.length,
      gradient: ['#4ade80', '#16a34a'],
      icon: 'https://cdn-icons-png.flaticon.com/512/1828/1828859.png',
      navigate: () => navigation.navigate('TaskListTabs', { filter: 'all' }),
    },
    {
      title: 'Pending Tasks',
      count: pendingTasks.length,
      gradient: ['#facc15', '#ca8a04'],
      icon: 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png',
      navigate: () => navigation.navigate('TaskListTabs', { filter: 'pending' }),
    },
    {
      title: 'Completed Tasks',
      count: completedTasks.length,
      gradient: ['#22d3ee', '#06b6d4'],
      icon: 'https://cdn-icons-png.flaticon.com/512/845/845646.png',
      navigate: () => navigation.navigate('TaskListTabs', { filter: 'completed' }),
    },
    {
      title: "Today's Tasks",
      count: todayTasks.length,
      gradient: ['#a78bfa', '#7c3aed'],
      icon: 'https://cdn-icons-png.flaticon.com/512/1828/1828885.png',
      navigate: () => navigation.navigate('TaskListTabs', { filter: 'today' }),
      badge: 'Today',
    },
  ];

  return (
    <View className="flex-1 bg-gray-100">
      <UserInfo />
      <ScrollView className="p-4">
        <Text className="text-3xl font-bold mb-6 ml-2 text-gray-800">Task Overview</Text>

        <View className="flex-row flex-wrap justify-between -mx-2">
          {boxes.map((box, index) => {
            const scale = new Animated.Value(1);

            const onPressIn = () => {
              Animated.spring(scale, {
                toValue: 0.95,
                useNativeDriver: true,
              }).start();
            };

            const onPressOut = () => {
              Animated.spring(scale, {
                toValue: 1,
                useNativeDriver: true,
              }).start();
            };

            return (
              <AnimatedPressable
                key={index}
                onPress={box.navigate}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                style={{ transform: [{ scale }], width: '48%' }}
                className="mb-4 rounded-2xl shadow-lg overflow-hidden"
              >
                <LinearGradient
                  colors={box.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="p-4 h-40 justify-between"
                >
                  {box.badge && (
                    <View className="bg-white px-2 py-1 rounded-full self-start">
                      <Text className="text-xs font-bold text-gray-800">{box.badge}</Text>
                    </View>
                  )}

                  <Image
                    source={{ uri: box.icon }}
                    style={{ width: 40, height: 40 }}
                    className="self-end"
                  />

                  <View className="mt-auto">
                    <Text className="text-white font-bold text-lg">{box.title}</Text>
                    <Text className="text-white font-extrabold text-3xl mt-1">{box.count}</Text>
                  </View>
                </LinearGradient>
              </AnimatedPressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default TasksOverview;
