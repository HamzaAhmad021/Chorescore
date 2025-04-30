import React from 'react';
import {View, Text, StatusBar, TouchableOpacity} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {COLORS} from '../../../Assets/Themes';

const Login = ({navigation}) => {
  const renderInputView = () => (
    <View style={{marginTop: 20}}>
      <Text style={styles.email}>Email</Text>
      <CustomIconInput
        placeholder={'Enter your email'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
      />
      <Text style={styles.email}>Password</Text>
      <CustomIconInput
        placeholder={'Enter your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
      />
    </View>
  );

  const renderSignUp = () => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 15,
      }}>
      <Text style={styles.accountText}>Don`t have an account?</Text>
      <TouchableOpacity
        onPress={() => navigation.navigate(NavigationRoutes.SignUp)}>
        <Text style={styles.signUpText}>SignUp</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor={COLORS.OffWhiteSmoke}
      />
      <View style={styles.screen}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.text}>Welcome back to your account.</Text>
        {renderInputView()}
        <TouchableOpacity
          onPress={() => navigation.navigate(NavigationRoutes.ForgotPassword)}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
        <CustomButton
          title={'Continue'}
          extraStyle={styles.btnExtra}
          textStyle={styles.textExtraStyle}
          onPress={() => navigation.navigate(NavigationRoutes.BottomNavigation)}
        />
      </View>
      {renderSignUp()}
    </View>
  );
};
export default Login;
