import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {useSelector} from 'react-redux';
import styles from './styles';
import CustomIconInput from '../../../Components/CustomInput';
import {isValidEmail, validateError} from '../../../Utils';
import {Enum, ERROR_MSG} from '../../../Constants/Enum';
import CustomButton from '../../../Components/CustomButton';
import {postRequest, postWithBearer} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';

const InviteFamily = ({navigation}) => {
  const family = useSelector(state => state.userData.family);
  const user = useSelector(state => state.userData.user);
  const [name, setName] = useState({value: '', error: false});
  const [email, setEmail] = useState({value: '', error: false});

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
    try {
      const body = {
        email: email?.value,
        // family: family[0].id,
        name: name?.value,
        // invitation_token: '<uuid>',
      };
      await postWithBearer(APIRoutes.familyInvite, body)
        .then(response => {
          if (response?.status === Enum.success_status) {
            navigation.goBack();
          } else {
            alert(Enum.something_wrong);
          }
        })
        .catch(error => {
          alert(
            error?.status === 403
              ? error?.response?.data?.detail
              : 'Please check your credentials.',
          );
        });
    } catch (error) {
      console.log('invitation error->', error);
    }
  };

  return (
    <View style={styles.Container}>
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
