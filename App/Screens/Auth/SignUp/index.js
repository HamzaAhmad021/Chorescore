import React, {useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import styles from './style';
import CustomIconInput from '../../../Components/CustomInput';
import CustomButton from '../../../Components/CustomButton';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {COLORS} from '../../../Assets/Themes';
import { APIRoutes } from '../../../Api/ApiRoutes';
import { postRequest } from '../../../Api/NetworkCalls';

const SignUp = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [LastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userName, setUserName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [invitation, setInvitation] = useState('');

  const SignUpApi = async () => {
    let headers = {
      'Content-Type': 'application/json',
    };
    let obj = {
      email: email,
      first_name: firstName,
      last_name: LastName,
      password1: password,
      password2: confirmPassword,
      username: userName,
      family_name: familyName,
      invitation_token: invitation,
    };
    await postRequest(APIRoutes.SignUp, obj, headers)
      .then(res => {
        console.log('res umar:', res.data);
      })
      .catch(err => console.log(JSON.stringify(err), 'mian'));
  };

  const renderInputView = () => (
    <View style={{marginTop: 20}}>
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
      <Text style={styles.email}>Password</Text>
      <CustomIconInput
        placeholder={'Enter your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={password}
        onChangeText={setPassword}
      />
      <Text style={styles.email}>Confirm Password</Text>
      <CustomIconInput
        placeholder={'Confirm your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      <Text style={styles.email}>Username</Text>
      <CustomIconInput
        placeholder={'Enter username'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={userName}
        onChangeText={setUserName}
      />
      <Text style={styles.email}>Family Name</Text>
      <CustomIconInput
        placeholder={'Enter family name'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={familyName}
        onChangeText={setFamilyName}
      />
      <Text style={styles.email}>Invitation Code</Text>
      <CustomIconInput
        placeholder={'Enter invitation code'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={invitation}
        onChangeText={setInvitation}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor={COLORS.OffWhiteSmoke}
      />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <LeftIcon name="left" size={27} color={COLORS.grayScale} />
        </TouchableOpacity>
        <Text style={styles.title}>Create Your Account</Text>
      </View>
      <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
        {renderInputView()}
        <CustomButton
          title={'Continue'}
          extraStyle={styles.btnExtra}
          textStyle={styles.textExtraStyle}
          onPress={() => {
            //navigation.navigate(NavigationRoutes.BottomNavigation);
            SignUpApi();
          }}
        />
      </ScrollView>
    </View>
  );
};
export default SignUp;
