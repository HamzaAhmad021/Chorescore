import React, {useState} from 'react';
import {View, Text, StatusBar, TouchableOpacity, Alert} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {postRequest} from '../../../API/ApiRequests';
import {APIRoutes} from '../../../API/ApiRoutes';

const ForgotPassword = ({navigation}) => {
  const [email, setEmail] = useState({value: '', error: false});

  const validateEmail = value => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) return 'Email is required.';
    if (!regex.test(value)) return 'Please enter a valid email address.';
    return '';
  };

  const handleForgotPassword = async () => {
    const emailError = validateEmail(email.value);

    if (emailError) {
      setEmail(prev => ({...prev, error: true}));
      return;
    }

    try {
      const response = await postRequest(APIRoutes.ForgotPassword, {
        email: email.value,
      });

      if (response?.status === 200 || response?.data?.success) {
        Alert.alert('Success', 'A reset link has been sent to your email.', [
          {
            text: 'OK',
            onPress: () => navigation.navigate(NavigationRoutes.Login),
          },
        ]);
      } else {
        Alert.alert('Error', 'Something went wrong.');
        navigation.goBack();
      }
    } catch (error) {
      console.error(
        'ForgotPassword Error:',
        error?.response?.data || error.message,
      );
      Alert.alert('Error', 'Failed to send reset link. Please try again.');
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#f0fcf4"
      />
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftIcon name="left" size={27} color="#0C2A4E" />
          </TouchableOpacity>
          <Text style={styles.title}>Forgot Password</Text>
        </View>
        <View style={{marginTop: 20}}>
          <Text style={styles.email}>Email</Text>
          <CustomIconInput
            placeholder={'Enter your email'}
            placeholderTextColor={'lightgrey'}
            additionalStyle={styles.inputExtra}
            value={email.value}
            onChangeText={text => setEmail({value: text, error: false})}
            keyboardType="email-address"
            autoCapitalize="none"
            error={email.error}
            errorMsg={validateEmail(email.value)}
          />
        </View>
      </View>
      <CustomButton
        title={'Continue'}
        extraStyle={styles.btnExtra}
        textStyle={styles.textExtraStyle}
        onPress={handleForgotPassword}
      />
    </View>
  );
};

export default ForgotPassword;
