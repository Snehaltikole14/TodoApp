import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function EditProfileScreen({ navigation, route }) {
  const userId = route.params?.userId || 1;
  const token = route.params?.token || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDOBPicker, setShowDOBPicker] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('http://192.168.31.224:8080/api/auth/profile', {
        method: 'GET',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) return;
      const data = await res.json();
      setName(data.name || '');
      setEmail(data.email || '');
      setPhoneNumber(data.phoneNumber || '');
      setDateOfBirth(data.dateOfBirth || '');
      if (data.profileImage) setImageUri(data.profileImage);
    } catch (err) {
      console.error('fetchProfile err', err);
    }
  };

  // Image picker
  const pickImage = async () => {
    const options = { mediaType: 'photo', quality: 0.8, includeBase64: false };
    launchImageLibrary(options, response => {
      if (response.didCancel) return;
      if (response.errorCode) {
        Alert.alert('Error', response.errorMessage || 'ImagePicker error');
        return;
      }
      if (response.assets && response.assets.length > 0) {
        setImageUri(response.assets[0].uri);
      }
    });
  };

  // Date picker change
  const dobDate = dateOfBirth ? new Date(dateOfBirth) : new Date('2000-01-01');
  const onDOBChange = ( selectedDate) => {
    setShowDOBPicker(Platform.OS === 'ios');
    if (selectedDate) {
      const formatted = selectedDate.toISOString().split('T')[0];
      setDateOfBirth(formatted);
    }
  };

  const handleSave = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Name and email are required.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phoneNumber', phoneNumber);
    formData.append('dateOfBirth', dateOfBirth);

  

    try {
      const res = await fetch(`http://192.168.31.224:8080/api/auth/${userId}`, {
        method: 'PUT',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (res.ok) {
        Alert.alert('Success', 'Profile updated');
        navigation.goBack();
      } else {
        const text = await res.text();
        Alert.alert('Update failed', text || 'Server error');
      }
    } catch (err) {
      console.error('handleSave err', err);
      Alert.alert('Error', 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50 p-5">
      <Text className="text-2xl font-bold mb-6 text-center">Edit Profile</Text>

      {/* Profile Image */}
      <TouchableOpacity onPress={pickImage} className="items-center mb-6">
        <Image
          source={{
            uri:
              imageUri ||
              'https://cdn-icons-png.flaticon.com/512/4140/4140037.png',
          }}
          className="w-28 h-28 rounded-full bg-gray-200"
        />
        <View className="absolute bottom-4 right-24 bg-gray-200 p-2 rounded-full">
          <Text className="text-white text-xs">📷</Text>
        </View>
      </TouchableOpacity>

      {/* Name */}
      <Text className="text-sm text-gray-600">Full Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Full name"
        className="border-b border-gray-300 py-2 mb-4 text-base"
      />

      {/* Email */}
      <Text className="text-sm text-gray-600">Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        className="border-b border-gray-300 py-2 mb-4 text-base"
      />

      {/* Phone */}
      <Text className="text-sm text-gray-600">Phone Number</Text>
      <TextInput
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        placeholder="Phone Number"
        keyboardType="phone-pad"
        className="border-b border-gray-300 py-2 mb-4 text-base"
      />

      {/* DOB */}
      <Text className="text-sm text-gray-600 mb-1">Date of Birth</Text>
      <TouchableOpacity
        className="border-b border-gray-300 py-2 mb-4"
        onPress={() => setShowDOBPicker(true)}
      >
        <Text className="text-base text-gray-800">
          {dateOfBirth || 'Select your date of birth'}
        </Text>
      </TouchableOpacity>
      {showDOBPicker && (
        <DateTimePicker
          value={dobDate}
          mode="date"
          display="default"
          onChange={onDOBChange}
          maximumDate={new Date()}
        />
      )}

      {/* Save Button */}
      <TouchableOpacity
        className="bg-violet-600 py-3 rounded-lg items-center mt-4 shadow-md"
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-lg">Save Changes</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
