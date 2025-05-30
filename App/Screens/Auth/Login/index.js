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
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {COLORS} from '../../../Assets/Themes';
import {
  getRequest,
  getWithBearer,
  postRequest,
} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {useDispatch} from 'react-redux';
import {
  setApiKey,
  setFamilyList,
  setUserData,
} from '../../../Redux/slicers/userDataSlice';
import {isValidEmail, isValidPassword, validateError} from '../../../Utils';
import {Enum, ERROR_MSG} from '../../../Constants/Enum';
import LoaderOverlay from '../../../Components/LoaderOverlay';
import {
  setPoints,
  setPointsList,
} from '../../../Redux/slicers/pointsHistorySlice';
import axios from 'axios';

const Login = ({navigation}) => {
  const dispatch = useDispatch();
  const [nameEmail, setNameEmail] = useState({value: '', error: false});
  const [password, setPassword] = useState({value: '', error: false});
  const [loading, setLoading] = useState(false);
  const checkValidation = () => {
    let checked = true;
    if (nameEmail?.value === '') {
      setNameEmail({value: nameEmail?.value, error: true});
      checked = false;
    }
    if (!isValidPassword(password?.value)) {
      setPassword({value: password?.value, error: true});
      checked = false;
    }
    if (checked) {
      loginAPI();
    }
  };

  const loginAPI = async () => {
    setLoading(true);
    try {
      let obj = {
        email: isValidEmail(nameEmail?.value) ? nameEmail?.value : '',
        username: nameEmail?.value,
        password: password?.value,
      };

      const response = await postRequest(APIRoutes.Login, obj);

      if (response?.status === Enum.success_status) {
        dispatch(setApiKey(response?.data?.key));
        await profileAPI(response?.data?.key); // chaining next step
      } else {
        alert(Enum.something_wrong);
      }
    } catch (error) {
      setLoading(false);
      console.log('login API Error:', JSON.stringify(error.response));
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
      alert(error?.status >= 500 ? 'Email already exists.' : message);
    } finally {
      setLoading(false);
    }
  };

  const profileAPI = async token => {
    try {
      // let config = {
      //   method: 'get',
      //   maxBodyLength: Infinity,
      //   url: 'https://dev.chorescore.nl/api/profile/',
      //   headers: {
      //     Accept: 'application/json',
      //     sessionid: '••••••',
      //     Cookie: 'sessionid=xdjvax5vx5xtamhpedi2qdg97vx35bau',
      //     'x-api-key': token,
      //   },
      // };

      // axios
      //   .request(config)
      //   .then(response => {
      //     console.log(JSON.stringify(response.data));
      //   })
      //   .catch(error => {
      //     console.log(error);
      //   });
      console.log('profile API called with token:', token);
      const response = await getRequest(APIRoutes.Profile);
      console.log('profile API response:', JSON.stringify(response));

      if (response?.status === Enum.success_status) {
        dispatch(setUserData(response?.data));
        await familyAPI(response?.data);
      } else {
        alert(Enum.something_wrong);
      }
    } catch (error) {
      setLoading(false);
      console.log('profile API Error complete:', JSON.stringify(error));
      console.log('profile API Error:', JSON.stringify(error));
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
      alert(error?.status >= 500 ? 'Email already exists.' : message);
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
      alert(error?.status >= 500 ? 'Email already exists.' : message);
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
      <Text style={styles.email}>Username/Email</Text>
      <CustomIconInput
        placeholder={'Enter your username or email'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={nameEmail?.value}
        error={nameEmail?.error}
        errorMsg={validateError(
          nameEmail?.value,
          'Email or Username',
          ERROR_MSG.email_or_username,
        )}
        onChangeText={text => setNameEmail({value: text, error: false})}
      />
      <Text style={styles.email}>Password</Text>
      <CustomIconInput
        placeholder={'Enter your password'}
        placeholderTextColor={'lightgrey'}
        additionalStyle={styles.inputExtra}
        value={password?.value}
        error={password?.error}
        isPasswordInput={true}
        errorMsg={validateError(
          password?.value,
          'Password',
          ERROR_MSG.password,
        )}
        onChangeText={text => setPassword({value: text, error: false})}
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
      <Text style={styles.accountText}>Don’t have an account?</Text>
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
      {loading && <LoaderOverlay />}
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentView}
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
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
          onPress={checkValidation}
        />
      </ScrollView>
      {renderSignUp()}
    </View>
  );
};

export default Login;
