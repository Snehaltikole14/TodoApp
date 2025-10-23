import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

const Home = ({ navigation, setUserToken }) => {
  return (
    <View className="flex-1 justify-center items-center bg-teal-100 p-5">
      {/* Logo */}

      <Image
        source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
        className="w-48 h-48 mr-52"
      />
      

      {/* Avatar/Image */}
      <Image
        source={{ uri: 'https://i.postimg.cc/vmWctt7w/img.png' }}
        className="w-[265px] h-[200px] my-4"
      />

      {/* Heading */}
      <Text className="text-lg font-bold text-center mt-2">
        Gets things with TODOs
      </Text>

      {/* Description */}
      <Text className="text-sm text-center mt-2 px-2">
        We’ve spent over a decade refining TodoList to be an extension of your
        mind. Capture and organize tasks instantly using easy-flowing, natural
        language.
      </Text>

      {/* Get Started Button */}
      <TouchableOpacity
        className="bg-teal-400 w-full rounded-lg p-4 mt-6 mb-20 items-center"
        onPress={() => navigation.navigate('TaskOverview')}
      >
        <Text className="text-white text-lg font-bold">Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
