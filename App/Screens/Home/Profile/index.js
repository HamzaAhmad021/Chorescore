import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import axios from 'axios';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {COLORS} from '../../../Assets/Themes';
import {useDispatch, useSelector} from 'react-redux';
import {
  deleteRequest,
  deleteWithBearer,
  getRequest,
  putWithBearer,
} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {resetUserData, setFamilyList, setUserData} from '../../../Redux/slicers/userDataSlice';
import {Enum} from '../../../Constants/Enum';
import LoaderOverlay from '../../../Components/LoaderOverlay';
import { NavigationRoutes } from '../../../Navigation/NavigationRoutes';

const Profile = ({navigation}) => {
  const user = useSelector(state => state.userData.user);
  const apiKey = useSelector(state => state.userData.apiKey);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [LastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      setEmail(user.email || '');
      setFirstName(user.first_name || '');
      setLastName(user.last_name || '');
    }
  }, [user]);

  const handleUpdateUser = async () => {
    try {
      if (!apiKey) {
        console.warn('No token available.');
        return;
      }
      setLoading(true);
      const data = {
        first_name: firstName,
        last_name: LastName,
      };

      const response = await putWithBearer(
        APIRoutes.updateProfile,
        data,
        apiKey,
      );

      if (response?.status === Enum.success_status) {
        console.log('Profile updated successfully:', response.data);
        dispatch(setUserData(response.data));
        await familyAPI();
      } else {
        console.warn('Failed to update profile:', response?.data);
      }
    } catch (error) {
      setLoading(false);
      console.error('Update Error:', error.response?.data || error.message);
    }
  };

  const familyAPI = async () => {
    try {
      const response = await getRequest(APIRoutes.familyEP);

      if (response?.status === Enum.success_status) {
        dispatch(setFamilyList(response?.data));
        navigation.goBack();
        setLoading(false);
      } else {
        alert(Enum.something_wrong);
      }
    } catch (error) {
      setLoading(false);
      alert(
        error?.status === 403
          ? error?.response?.data?.detail
          : 'Please check your credentials.',
      );
    }
  };

  // const deleteUser = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await deleteWithBearer(APIRoutes.deleteProfile, apiKey);

  //     if (
  //       response?.status === 204 ||
  //       response?.status === Enum.success_status
  //     ) {
  //       Alert.alert('Deleted', 'Your profile has been deleted.', [
  //         {
  //           text: 'OK',
  //           onPress: () => {
  //             navigation.reset({
  //               index: 0,
  //               routes: [{name: 'Login'}],
  //             });
  //           },
  //         },
  //       ]);
  //     } else {
  //       Alert.alert('Error', 'Failed to delete profile.');
  //     }
  //   } catch (error) {
  //     console.error('Delete Error:', error.response?.data || error.message);
  //     Alert.alert('Error', 'Could not delete profile.');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const deleteUser = () => {
    Alert.alert(
      'Account Deletion Scheduled',
      'Your account will be deleted in 30 days.',
      [
        {
          text: 'OK',
          onPress: () => {
            dispatch(resetUserData());
            navigation.reset({
              index: 0,
              routes: [{name: NavigationRoutes.Login}],
            });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {loading && <LoaderOverlay />}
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
          containerStyles={styles.inputExtra}
          value={email}
          editable={false}
          onChangeText={setEmail}
        />
        <Text style={styles.email}>First Name</Text>
        <CustomIconInput
          placeholder={'Enter your first name'}
          placeholderTextColor={'lightgrey'}
          containerStyles={styles.inputExtra}
          value={firstName}
          onChangeText={setFirstName}
        />
        <Text style={styles.email}>Last Name</Text>
        <CustomIconInput
          placeholder={'Enter your last name'}
          placeholderTextColor={'lightgrey'}
          containerStyles={styles.inputExtra}
          value={LastName}
          onChangeText={setLastName}
        />
        <CustomButton
          title={'Continue'}
          extraStyle={{marginTop: 20, backgroundColor: COLORS.ParrotGreen}}
          onPress={handleUpdateUser}
        />
        <CustomButton
          title={'Delete Profile'}
          extraStyle={{marginTop: 20, backgroundColor: COLORS.ParrotGreen}}
          onPress={() =>
            Alert.alert(
              'Confirm Deletion',
              'Are you sure you want to delete your profile? This action cannot be undone.',
              [
                {text: 'Cancel', style: 'cancel'},
                {text: 'Yes', onPress: () => deleteUser(user?.id)},
              ],
              {cancelable: true},
            )
          }
        />
      </View>
    </View>
  );
};

export default Profile;
