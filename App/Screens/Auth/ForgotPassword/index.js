import React from 'react';
import {View, Text, StatusBar, TouchableOpacity} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import { COLORS } from '../../../Assets/Themes';

const ForgotPassword = ({navigation}) => {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor={COLORS.OffWhiteSmoke}
      />
      <View style={styles.screen}>
        <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <LeftIcon name="left" size={27} color= {COLORS.grayScale}/>
        </TouchableOpacity>
        <Text style={styles.title}>Forgot Password</Text>
        </View>
        <View style={{marginTop: 20}}>
          <Text style={styles.email}>Email</Text>
          <CustomIconInput
            placeholder={'Enter your email'}
            placeholderTextColor={'lightgrey'}
            additionalStyle={styles.inputExtra}
          />
        </View>
      </View>
      <CustomButton
        title={'Continue'}
        extraStyle={styles.btnExtra}
        textStyle={styles.textExtraStyle}
        onPress={() => navigation.navigate(NavigationRoutes.Login)}
      />
    </View>
  );
};
export default ForgotPassword;
