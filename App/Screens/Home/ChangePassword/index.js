import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {useSelector} from 'react-redux';
import styles from './styles';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import {postRequest} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {Enum} from '../../../Constants/Enum';
import {COLORS} from '../../../Assets/Themes';
import LoaderOverlay from '../../../Components/LoaderOverlay';

const ChangePassword = ({navigation}) => {
  const [newPassword, setNewPassword] = useState({value: '', error: ''});
  const [confirmPassword, setConfirmPassword] = useState({
    value: '',
    error: '',
  });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    let isValid = true;
    let newPassError = '';
    let confirmPassError = '';

    if (!newPassword.value) {
      newPassError = 'New password is required.';
      isValid = false;
    } else if (newPassword.value.length < 8) {
      newPassError = 'Password must be at least 8 characters.';
      isValid = false;
    }

    if (!confirmPassword.value) {
      confirmPassError = 'Please confirm your password.';
      isValid = false;
    } else if (confirmPassword.value !== newPassword.value) {
      confirmPassError = 'Passwords do not match.';
      isValid = false;
    }

    setNewPassword(prev => ({...prev, error: newPassError}));
    setConfirmPassword(prev => ({...prev, error: confirmPassError}));

    if (isValid) {
      Alert.alert(
        'Confirm',
        'Are you sure you want to change password?',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Yes', onPress: handleChangePassword},
        ],
        {cancelable: true},
      );
    }
  };

  const handleChangePassword = async () => {
    setLoading(true);
    try {
      const body = {
        new_password1: newPassword.value,
        new_password2: confirmPassword.value,
      };

      const response = await postRequest(APIRoutes.changePassword, body);

      if (response?.status === Enum.success_status) {
        Alert.alert('Success', 'Password changed successfully.', [
          {text: 'OK', onPress: () => navigation.goBack()},
        ]);
      } else {
        Alert.alert(
          'Error',
          response?.data?.message || 'Something went wrong.',
        );
      }
    } catch (err) {
      const fallback =
        err?.response?.data?.new_password2?.[0] || 'Failed to change password.';
      Alert.alert('Error', fallback);
      console.error('Change password error:', JSON.stringify(err?.response));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.Container}>
      {loading && <LoaderOverlay />}
      <View style={styles.Screen}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftIcon name="left" size={25} />
          </TouchableOpacity>
          <Text style={styles.headerName}>{'  '}Change Password</Text>
        </View>

        <Text style={styles.header}>Update your password</Text>
        <View style={styles.infoContainer}>
          <View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldHeader}>New Password</Text>
              <CustomIconInput
                placeholder="Enter new password"
                placeholderTextColor="gray"
                secureTextEntry
                value={newPassword.value}
                error={!!newPassword.error}
                errorMsg={newPassword.error}
                onChangeText={text => setNewPassword({value: text, error: ''})}
              />
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.fieldHeader}>Confirm New Password</Text>
              <CustomIconInput
                placeholder="Confirm new password"
                placeholderTextColor="gray"
                secureTextEntry
                value={confirmPassword.value}
                error={!!confirmPassword.error}
                errorMsg={confirmPassword.error}
                onChangeText={text =>
                  setConfirmPassword({value: text, error: ''})
                }
              />
            </View>
          </View>

          <CustomButton
            title={'Change Password'}
            disabled={loading}
            extraStyle={styles.btnExtra}
            textStyle={styles.textExtraStyle}
            onPress={validate}
          />
        </View>
      </View>
    </View>
  );
};

export default ChangePassword;
