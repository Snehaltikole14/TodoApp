import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { styled } from 'nativewind';
import { toggleTodo } from './todoSlice';

const TaskCard = styled(View); // Removed LinearGradient
const TabButton = styled(TouchableOpacity);

const TaskListTabs = () => {
  const { todos } = useSelector(state => state.todo);
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const today = new Date().toISOString().split('T')[0];

  // Tabs
  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'completed', label: 'Done' },
    { key: 'pending', label: 'Pending' },
    { key: 'today', label: 'Today' },
  ];

  // Filter tasks by tab and search
  const getFilteredTasks = () => {
    let filtered = todos;

    if (activeTab === 'completed') filtered = todos.filter(t => t.completed);
    else if (activeTab === 'pending')
      filtered = todos.filter(t => !t.completed);
    else if (activeTab === 'today')
      filtered = todos.filter(t => t.date === today);

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (t.tag && t.tag.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    }

    return filtered;
  };

  const filteredTasks = useMemo(getFilteredTasks, [
    activeTab,
    searchQuery,
    todos,
  ]);

  // Task background color based on status
  const getStatusColor = task => {
    if (task.completed) return 'bg-green-500';
    if (!task.completed && task.date === today) return 'bg-purple-500';
    if (!task.completed) return 'bg-gray-400';
    return 'bg-gray-400';
  };

  return (
    <View className="flex-1 bg-gray-100 p-4">
      {/* Search Bar */}
      <TextInput
        placeholder="Search tasks..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        className="bg-white p-4 rounded-xl border border-gray-300 mb-5"
        placeholderTextColor="#999"
      />

      {/* Tabs */}
      <View className="flex-row justify-between mb-3">
        {tabs.map(tab => (
          <TabButton
            key={tab.key}
            className={`flex-1 py-1 mx-0.5 rounded-lg ${
              activeTab === tab.key ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              className={`text-center text-sm font-bold ${
                activeTab === tab.key ? 'text-white' : 'text-gray-700'
              }`}
            >
              {tab.label}
            </Text>
          </TabButton>
        ))}
      </View>

      {/* Task Cards */}
      <ScrollView className="flex-1">
        {filteredTasks.map((task, index) => (
          <TaskCard
            key={index}
            className={`flex-row justify-between items-center ${getStatusColor(
              task,
            )} rounded-xl p-1 mb-3 shadow-md`}
          >
            <View className="flex-1 pr-2">
              <Text className="text-white font-bold text-base">
                {task.title}
              </Text>
              <Text className="text-white text-xs mt-1">{task.date}</Text>
              {task.tag && (
                <View className="bg-white px-2 py-0.5 rounded-full mt-1 self-start">
                  <Text className="text-gray-700 font-semibold text-xs">
                    {task.tag}
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity
              onPress={() => dispatch(toggleTodo(task.id))}
              className="p-1"
            >
              <Image
                source={{
                  uri: task.completed
                    ? 'https://cdn-icons-png.flaticon.com/512/845/845646.png'
                    : 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png',
                }}
                style={{ width: 28, height: 28 }}
              />
            </TouchableOpacity>

            {task.date === today && !task.completed && (
              <View className="absolute top-1 right-1 bg-white px-2 py-0.5 rounded-full">
                <Text className="text-purple-500 text-xs font-bold">Today</Text>
              </View>
            )}
          </TaskCard>
        ))}

        {filteredTasks.length === 0 && (
          <View className="items-center mt-10">
            <Text className="text-gray-400 text-lg">No tasks found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default TaskListTabs;
