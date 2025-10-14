import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'react-native-image-picker';

const ProfileScreen = ({ setUserToken }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'No token found. Please log in again.');
        setLoading(false);
        return;
      }

      const res = await fetch('http://192.168.31.224:8080/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch profile');

      const data = await res.json();
      setUser(data);
      setName(data.name || '');
      setEmail(data.email || '');
    } catch (error) {
      console.log('Fetch profile error:', error);
      Alert.alert('Error', 'Unable to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, response => {
      if (response.didCancel) return;
      if (response.errorCode) {
        Alert.alert('Error', response.errorMessage);
        return;
      }
      setImage(response.assets[0]);
    });
  };

  const updateProfile = async () => {
    if (!user?.id) return;
    setLoading(true);

    try {
      const token = await AsyncStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);

      if (image) {
        formData.append('file', {
          uri: image.uri,
          name: image.fileName,
          type: image.type,
        });
      }

      const res = await fetch(
        `http://192.168.31.224:8080/api/auth/${user.id}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
          body: formData,
        },
      );

      if (!res.ok) throw new Error('Update failed');

      const updatedUser = await res.json();
      setUser(updatedUser);
      Alert.alert('Success ', '🎉 User updated successfully!');
      setImage(null);
    } catch (error) {
      console.log('Update error:', error);
      Alert.alert('Error', 'Unable to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
      Alert.alert('Confirm Logout 🔓', 'Are you sure?', [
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

  return (
    <View className="flex-1 bg-teal-100">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Image
          source={{ uri: 'https://i.postimg.cc/kGZbpXBz/shape-1.png' }}
          className="w-40 h-40 "
        />

        {loading ? (
          <ActivityIndicator size="large" className="mt-10" />
        ) : user ? (
          <>
            {user.profileImage || image ? (
              <Image
                source={{ uri: image ? image.uri : user.profileImage }}
                className="w-28 h-28 rounded-full mx-auto mt-[-60px]"
              />
            ) : (
              <View className="w-28 h-28 rounded-full bg-gray-300 justify-center items-center mx-auto mt-[-60px]">
                <Text>No Image</Text>
              </View>
            )}

            <TouchableOpacity
              className="bg-teal-800 rounded-md w-48 h-10 mx-auto mt-3 justify-center items-center"
              onPress={pickImage}
            >
              <Text className="text-white font-bold">Change Profile Image</Text>
            </TouchableOpacity>

            <TextInput
              onChangeText={setName}
              placeholder="Name"
              className="w-11/12 h-10 bg-white border border-gray-300 rounded-md p-2 mt-4 mx-auto"
            />

            <TextInput
              onChangeText={setEmail}
              placeholder="Email"
              className="w-11/12 h-10 bg-white border border-gray-300 rounded-md p-2 mt-4 mx-auto"
            />

            <TouchableOpacity
              className="bg-teal-400 w-48 h-10 rounded-md mx-auto mt-4 justify-center items-center"
              onPress={updateProfile}
            >
              <Text className="text-white font-bold">Update Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-red-600 w-48 h-10 rounded-md mx-auto mt-4 justify-center items-center"
              onPress={handleLogout}
            >
              <Text className="text-white font-bold">Logout</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text className="text-center mt-10">No user data</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
