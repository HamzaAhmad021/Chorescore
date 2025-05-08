import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import axios from 'axios';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {COLORS} from '../../../Assets/Themes';

const Profile = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [LastName, setLastName] = useState('');

  const UserApi = async () => {
    try {
      const response = await axios.get(
        'https://dev.chorescore.nl/api/rest-auth/user/',
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('User Data:', response.data);
    } catch (error) {
      if (error.response) {
        console.log('Error:', error.response.data);
      } else {
        console.log('Error:', error.message);
      }
    }
  };

  const deleteUser = async (userId) => {
    try {
      const response = await axios.delete(`https://dev.chorescore.nl/api/profile/delete/${userId}`, {
        headers: {
          Authorization: '5f3f8d61bbed59f8a56d1a732213f296cf0f74cd',
          'Content-Type': 'application/json',
        },
      });
  
      console.log('Delete Success:', response.data);
    } catch (error) {
      if (error.response) {
        console.error('Delete Error:', error.response.data);
      } else {
        console.error('Error:', error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <LeftIcon name="left" size={27} color={COLORS.grayScale} />
        </TouchableOpacity>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.screen}>
        <Text style={styles.email}>Email</Text>
        <CustomIconInput
          placeholder={'Enter your email'}
          placeholderTextColor={'lightgrey'}
          additionalStyle={styles.inputExtra}
          value={email}
          onChangeText={setEmail}
        />
        <Text style={styles.email}>First Name</Text>
        <CustomIconInput
          placeholder={'Enter your first name'}
          placeholderTextColor={'lightgrey'}
          additionalStyle={styles.inputExtra}
          value={firstName}
          onChangeText={setFirstName}
        />
        <Text style={styles.email}>Last Name</Text>
        <CustomIconInput
          placeholder={'Enter your last name'}
          placeholderTextColor={'lightgrey'}
          additionalStyle={styles.inputExtra}
          value={LastName}
          onChangeText={setLastName}
        />
        <CustomButton
          title={'Continue'}
          extraStyle={{marginTop: 20, backgroundColor: COLORS.ParrotGreen}}
          onPress={UserApi}
        />
        <CustomButton
          title={'Delete Profile'}
          extraStyle={{marginTop: 20, backgroundColor: COLORS.ParrotGreen}}
          onPress={deleteUser}
        />
      </View>
    </View>
  );
};

export default Profile;
