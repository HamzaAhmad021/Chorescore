import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {useSelector} from 'react-redux';
import styles from './styles';
import CustomIconInput from '../../../Components/CustomInput';
import {isValidEmail, validateError} from '../../../Utils';
import {Enum, ERROR_MSG} from '../../../Constants/Enum';
import CustomButton from '../../../Components/CustomButton';
import {postRequest} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import LoaderOverlay from '../../../Components/LoaderOverlay';

const InviteFamily = ({navigation}) => {
  const family = useSelector(state => state.userData.family);
  const user = useSelector(state => state.userData.user);
  const [name, setName] = useState({value: '', error: false});
  const [email, setEmail] = useState({value: '', error: false});
  const [loading, setLoading] = useState(false); // ✅ loading state

  const checkValidation = () => {
    let checked = true;
    if (name?.value === '') {
      setName({value: name?.value, error: true});
      checked = false;
    }
    if (email?.value === '') {
      setEmail({value: email?.value, error: true});
      checked = false;
    }
    if (!isValidEmail(email?.value)) {
      setEmail({value: email?.value, error: true});
      validateError(email?.value, 'Member Email', ERROR_MSG.valid_email);
      checked = false;
    }
    if (checked) {
      handleInviteSend();
    }
  };

  const handleInviteSend = async () => {
    setLoading(true); // ✅ show loading
    try {
      const body = {
        email: email?.value,
        name: name?.value,
      };

      const response = await postRequest(APIRoutes.familyInvite, body);

      setLoading(false); // ✅ hide loading

      if (response?.status === Enum.success_create_status) {
        Alert.alert('Success', 'Invitation sent successfully.', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert('Error', Enum.something_wrong);
      }
    } catch (error) {
      setLoading(false); // ✅ hide loading
      console.log('invitation error ->', error);
      Alert.alert(
        'Error',
        error?.status === 403
          ? error?.response?.data?.detail
          : 'Please check your credentials.',
      );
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
          <Text style={styles.headerName}>{'  '}Family Invitation</Text>
        </View>
        <Text style={styles.header}>Enter Member Details</Text>
        <View style={styles.infoContainer}>
          <View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldHeader}>Invitee Name</Text>
              <CustomIconInput
                placeholder={'Enter Invitee Name'}
                placeholderTextColor={'lightgrey'}
                containerStyles={styles.inputExtra}
                value={name?.value}
                error={name?.error}
                errorMsg={validateError(
                  name?.value,
                  'Invitee Name',
                  ERROR_MSG.invitation_name,
                )}
                onChangeText={text => setName({value: text, error: false})}
              />
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldHeader}>Member Email</Text>
              <CustomIconInput
                placeholder={'Enter member email'}
                placeholderTextColor={'lightgrey'}
                containerStyles={styles.inputExtra}
                value={email?.value}
                error={email?.error}
                errorMsg={validateError(
                  email?.value,
                  'Member Email',
                  email ? ERROR_MSG.valid_email : ERROR_MSG.invitation_name,
                )}
                onChangeText={text => setEmail({value: text, error: false})}
              />
            </View>
          </View>
          <CustomButton
            title={'Send Invitation'}
            extraStyle={styles.btnExtra}
            textStyle={styles.textExtraStyle}
            onPress={checkValidation}
          />
        </View>
      </View>
    </View>
  );
};

export default InviteFamily;
