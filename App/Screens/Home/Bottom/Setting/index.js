/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View, Text, FlatList, TouchableOpacity, Linking} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './style';
import ProfileIcon from 'react-native-vector-icons/AntDesign';
import RightIcon from 'react-native-vector-icons/AntDesign';
import PrivacyIcon from 'react-native-vector-icons/AntDesign';
import DocumentIcon from 'react-native-vector-icons/Ionicons';
import LogIcon from 'react-native-vector-icons/Feather';
import {COLORS} from '../../../../Assets/Themes';
import {postRequest} from '../../../../Api/NetworkCalls';
import {APIRoutes} from '../../../../Api/ApiRoutes';
import {NavigationRoutes} from '../../../../Navigation/NavigationRoutes';
import {useDispatch} from 'react-redux';
import {resetUserData} from '../../../../Redux/slicers/userDataSlice';
import * as RNIap from 'react-native-iap';
import {useSelector} from 'react-redux';
import {Alert} from 'react-native';
import {setSubscriptionStatus} from '../../../../Redux/slicers/subscriptionSlice';

const settingsData = [
  {
    id: '1',
    label: 'Profile',
    icon: <ProfileIcon name="profile" size={30} color={'#8BCB34'} />,
  },
  {
    id: '3',
    label: 'Change Password',
    icon: <PrivacyIcon name="exclamationcircleo" size={27} color={'#8BCB34'} />,
  },
  {
    id: '4',
    label: 'Privacy Policy',
    icon: (
      <DocumentIcon name="document-text-outline" size={27} color={'#8BCB34'} />
    ),
  },
  {
    id: '5',
    label: 'Log Out',
    icon: <LogIcon name="log-out" size={30} color={'red'} />,
  },
];

const itemSkus = ['com.chorescore.adds'];

const Setting = ({navigation}) => {
  const dispatch = useDispatch();
  const isSubscribed = useSelector(state => state.subscription.isSubscribed);

  const handleSubscribe = async () => {
    try {
      const products = await RNIap.getProducts({skus: itemSkus});
      console.log('Available products:', products);
      const selectedProduct = products[0];
      if (!selectedProduct) {
        console.log('Error', 'Subscription product not found.');
        return;
      }

      const purchase = await RNIap.requestPurchase({
        skus: itemSkus,
      });

      if (purchase?.productId === itemSkus[0]) {
        dispatch(setSubscriptionStatus(true));
        Alert.alert(
          'Success',
          'Subscription activated! Enjoy ad-free experience.',
        );
      }
    } catch (error) {
      console.log('Subscription error:', error);
      Alert.alert(
        'Unavailable',
        'Subscriptions not available at the moment. Please try again later.',
      );
    }
  };
  const handlePrivacyPress = () => {
    const url = 'https://dev.chorescore.nl/privacy.html';
    Linking.openURL(url).catch(err => {
      console.warn('Failed to open URL:', err);
    });
  };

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
          Alert.alert(
            'Confirm Logout',
            'Are you sure you want to log out?',
            [
              {
                text: 'Cancel',
                style: 'cancel',
              },
              {
                text: 'Log Out',
                onPress: () => {
                  postRequest(APIRoutes.Logout);
                  dispatch(resetUserData());
                  navigation.reset({
                    index: 0,
                    routes: [{name: NavigationRoutes.Login}],
                  });
                },
                style: 'destructive',
              },
            ],
            {cancelable: true},
          );
        } else if (item.label === 'Change Password') {
          navigation.navigate(NavigationRoutes.ChangePassword);
        } else if (item.label === 'Privacy Policy') {
          handlePrivacyPress();
        } else if (item.label === 'Profile') {
          navigation.navigate(NavigationRoutes.Profile);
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
          <View>
            <View style={styles.Header}>
              <Text style={styles.headerName}>Settings</Text>
            </View>
            {!isSubscribed && (
              <TouchableOpacity onPress={handleSubscribe} activeOpacity={0.9}>
                <LinearGradient
                  colors={['#8BCB34', '#4CAF50']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}
                  style={{
                    margin: 20,
                    borderRadius: 12,
                    elevation: 4,
                    shadowColor: '#000',
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.3,
                    shadowRadius: 4,
                  }}>
                  <View style={{padding: 20, alignItems: 'center'}}>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: 'bold',
                        marginBottom: 5,
                      }}>
                      Enjoy an Ad-Free Experience
                    </Text>
                    <Text style={{color: '#fff', fontSize: 14}}>
                      Tap here to subscribe and remove all ads
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            )}

            {/* Settings Header */}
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
