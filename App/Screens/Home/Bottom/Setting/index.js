import React, {useEffect} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import styles from './style';
import ProfileIcon from 'react-native-vector-icons/AntDesign';
import RightIcon from 'react-native-vector-icons/AntDesign';
import PrivacyIcon from 'react-native-vector-icons/AntDesign';
import DocumentIcon from 'react-native-vector-icons/Ionicons';
import LogIcon from 'react-native-vector-icons/Feather';
import {COLORS} from '../../../../Assets/Themes';
import {getRequest, postRequest} from '../../../../Api/NetworkCalls';
import {APIRoutes} from '../../../../Api/ApiRoutes';
import {NavigationRoutes} from '../../../../Navigation/NavigationRoutes';
import {useDispatch} from 'react-redux';
import {resetUserData} from '../../../../Redux/slicers/userDataSlice';
import {Enum} from '../../../../Constants/Enum';

const settingsData = [
  {
    id: '1',
    label: 'Profile',
    icon: <ProfileIcon name="profile" size={30} color={'#8BCB34'} />,
  },
  {
    id: '2',
    label: 'FAQ',
    icon: (
      <DocumentIcon name="document-text-outline" size={27} color={'#8BCB34'} />
    ),
  },
  {
    id: '3',
    label: 'Privacy Policy',
    icon: <PrivacyIcon name="exclamationcircleo" size={27} color={'#8BCB34'} />,
  },
  {
    id: '4',
    label: 'Log Out',
    icon: <LogIcon name="log-out" size={30} color={'red'} />,
  },
];

const Setting = ({navigation}) => {
  const dispatch = useDispatch();

  const renderItem = ({item}) => (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 25,
      }}
      onPress={() => {
        if (item.label === 'Log Out') {
          postRequest(APIRoutes.Logout);
          dispatch(resetUserData());
          navigation.reset({
            index: 0,
            routes: [{name: NavigationRoutes.Login}],
          });
        }
      }}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {item.icon}
        <Text style={styles.text}>{item.label}</Text>
      </View>
      <RightIcon name="right" size={25} color={COLORS.grayScale} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <View style={styles.Header}>
            <Text style={styles.headerName}>Settings</Text>
          </View>
        }
        data={settingsData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.Screen}
      />
    </View>
  );
};

export default Setting;
