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
import {APIRoutes} from '../../../Api/ApiRoutes';
import {getRequest, postRequest} from '../../../Api/NetworkCalls';
import axios from 'axios';
import {Enum, ERROR_MSG} from '../../../Constants/Enum';
import {
  setApiKey,
  setFamilyList,
  setUserData,
} from '../../../Redux/slicers/userDataSlice';
import {isValidEmail, isValidPassword, validateError} from '../../../Utils';
import {useDispatch} from 'react-redux';
import LoaderOverlay from '../../../Components/LoaderOverlay';
import {
  setPoints,
  setPointsList,
} from '../../../Redux/slicers/pointsHistorySlice';

const SignUp = ({navigation}) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState({value: '', error: false});
  const [LastName, setLastName] = useState({value: '', error: false});
  const [confirmPassword, setConfirmPassword] = useState({
    value: '',
    error: false,
  });
  const [userName, setUserName] = useState({value: '', error: false});
  const [familyName, setFamilyName] = useState({value: '', error: false});
  const [invitation, setInvitation] = useState('');
  const [email, setEmail] = useState({value: '', error: false});
  const [password, setPassword] = useState({value: '', error: false});
  const [loading, setLoading] = useState(false);

  const checkValidation = () => {
    let checked = true;
    if (!firstName?.value) {
      setFirstName({value: firstName?.value, error: true});
      checked = false;
    }
    if (!LastName?.value) {
      setLastName({value: LastName?.value, error: true});
      checked = false;
    }
    if (!userName?.value) {
      setUserName({value: userName?.value, error: true});
      checked = false;
    }
    if (!familyName?.value) {
      setFamilyName({value: familyName?.value, error: true});
      checked = false;
    }
    if (!isValidEmail(email?.value)) {
      setEmail({value: email?.value, error: true});
      checked = false;
    }
    if (!isValidPassword(password?.value)) {
      setPassword({value: password?.value, error: true});
      checked = false;
    }
    if (!confirmPassword?.value || confirmPassword?.value !== password?.value) {
      setConfirmPassword({value: confirmPassword?.value, error: true});
      checked = false;
    }
    if (checked) {
      setLoading(true); // start loading before API
      signUpAPI();
    }
  };

  const signUpAPI = async () => {
    let obj = {
      email: email?.value,
      first_name: firstName?.value,
      last_name: LastName?.value,
      password1: password?.value,
      password2: confirmPassword?.value,
      username: userName?.value,
      family_name: familyName?.value,
      invitation_token: invitation,
    };

    try {
      const response = await postRequest(APIRoutes.SignUp, obj);
      if (response?.status === 201) {
        dispatch(setApiKey(response?.data));
        profileAPI();
      } else {
        alert(Enum.something_wrong);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.log('Sign Up API Error:', JSON.stringify(error.response));
      const errorData = error?.response?.data;
      let message = 'Please check your credentials.';

      if (typeof errorData === 'object' && errorData !== null) {
        const firstKey = Object.keys(errorData)[0];
        const firstError = errorData[firstKey];
        console.log('First Error:', firstError);
        if (firstError && firstError.length > 0) {
          message = firstError[0];
        } else if (typeof firstError === 'string') {
          message = firstError;
        }
      }
      console.log('Error Message:', error?.status);
      alert(error?.status >= 500 ? 'Email already exists.':message);
    }
  };

  const profileAPI = async () => {
    try {
      const response = await getRequest(APIRoutes.Profile);
      if (response?.status === Enum.success_status) {
        dispatch(setUserData(response?.data));
        setLoading(false);
        await familyAPI(response?.data); // Fetch family after setting user data
        // navigation.reset({
        //   index: 0,
        //   routes: [{name: NavigationRoutes.BottomNavigation}],
        // });
      } else {
        alert(Enum.something_wrong);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.log('Profile API Error:', JSON.stringify(error));
      alert(
        error?.status === 403
          ? error?.response?.data?.detail
          : 'Please check your credentials.',
      );
    }
  };

  const familyAPI = async userInfo => {
    try {
      const response = await getRequest(APIRoutes.familyEP);

      if (response?.status === Enum.success_status) {
        dispatch(setFamilyList(response?.data));
        await fetchPoints(userInfo); // Fetch points after setting family list
      } else {
        alert(Enum.something_wrong);
      }
    } catch (error) {
      alert(
        error?.status === 403
          ? error?.response?.data?.detail
          : 'Please check your credentials.',
      );
    }
  };

  const fetchPoints = async user => {
    try {
      const response = await getRequest(APIRoutes.pointScoreboard);

      const userPoints = response?.data?.totals?.[user?.pk]?.total_points;

      if (userPoints !== undefined && userPoints !== null) {
        dispatch(setPoints(userPoints));
      } else {
        dispatch(setPoints(0));
      }
      await fetchPointsHistory();
    } catch (error) {
      console.error('Failed to fetch points:', error);
    }
  };

  const fetchPointsHistory = async () => {
    try {
      const response = await getRequest(APIRoutes.createPoints);

      const userPointsList = response?.data;
      if (userPointsList) {
        dispatch(setPointsList(userPointsList));
      }
      navigation.reset({
        index: 0,
        routes: [{name: NavigationRoutes.BottomNavigation}],
      });
    } catch (error) {
      console.error('Failed to fetch points List:', error);
    }
  };

  const renderInputView = () => (
    <View style={{marginTop: 20}}>
      <Text style={styles.email}>First Name</Text>
      <CustomIconInput
        placeholder={'Enter your first name'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={firstName?.value}
        error={firstName?.error}
        errorMsg={validateError(
          firstName?.value,
          'First Name',
          ERROR_MSG.first_name,
        )}
        onChangeText={text => setFirstName({value: text, error: false})}
      />
      <Text style={styles.email}>Last Name</Text>
      <CustomIconInput
        placeholder={'Enter your last name'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={LastName?.value}
        error={LastName?.error}
        errorMsg={validateError(
          LastName?.value,
          'Last Name',
          ERROR_MSG.full_name,
        )}
        onChangeText={text => setLastName({value: text, error: false})}
      />
      <Text style={styles.email}>Email</Text>
      <CustomIconInput
        placeholder={'Enter your email'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={email?.value}
        error={email?.error}
        errorMsg={validateError(email?.value, 'Email', ERROR_MSG.valid_email)}
        onChangeText={text => setEmail({value: text, error: false})}
      />
      <Text style={styles.email}>Username</Text>
      <CustomIconInput
        placeholder={'Enter username'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={userName?.value}
        error={userName?.error}
        errorMsg={validateError(
          userName?.value,
          'Username',
          ERROR_MSG.email_or_username,
        )}
        onChangeText={text => setUserName({value: text, error: false})}
      />
      <Text style={styles.email}>Family Name</Text>
      <CustomIconInput
        placeholder={'Enter family name'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={familyName?.value}
        error={familyName?.error}
        errorMsg={validateError(
          familyName?.value,
          'Family Name',
          ERROR_MSG.first_name,
        )}
        onChangeText={text => setFamilyName({value: text, error: false})}
      />
      <Text style={styles.email}>Password</Text>
      <CustomIconInput
        placeholder={'Enter your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={password?.value}
        error={password?.error}
        errorMsg={validateError(
          password?.value,
          'Password',
          ERROR_MSG.password,
        )}
        onChangeText={text => setPassword({value: text, error: false})}
      />
      <Text style={styles.email}>Confirm Password</Text>
      <CustomIconInput
        placeholder={'Confirm your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={confirmPassword?.value}
        error={confirmPassword?.error}
        errorMsg={validateError(
          confirmPassword?.value,
          'Confirm Password',
          ERROR_MSG.password_must_same,
        )}
        onChangeText={text => setConfirmPassword({value: text, error: false})}
      />

      <Text style={styles.email}>Invitation Code (Optional)</Text>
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
      {loading && <LoaderOverlay />}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <LeftIcon name="left" size={27} color={COLORS.grayScale} />
        </TouchableOpacity>
        <Text style={styles.title}>Create Your Account</Text>
      </View>
      <ScrollView
        style={styles.screen}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}>
        {renderInputView()}
        <CustomButton
          title={'Continue'}
          extraStyle={styles.btnExtra}
          textStyle={styles.textExtraStyle}
          onPress={checkValidation}
        />
      </ScrollView>
    </View>
  );
};
export default SignUp;
