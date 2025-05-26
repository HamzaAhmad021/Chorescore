/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import 'react-native-gesture-handler';
import React, {useRef, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {NavigationRoutes} from './NavigationRoutes';
import Dashboard from '../Screens/Home/Bottom/Dashboard';
import History from '../Screens/Home/Bottom/History';
import Family from '../Screens/Home/Bottom/Family';
import Setting from '../Screens/Home/Bottom/Setting';
import FamilyPic from '../Assets/Svg/FamilyPic.svg';
import HistoryPic from '../Assets/Svg/HistoryPic.svg';
import DashPic from '../Assets/Svg/DashPic.svg';
import SettingPic from '../Assets/Svg/SettingPic.svg';
import PlusIcon from '../Assets/Svg/PlusIcon.svg';

import admob, {
  InterstitialAd,
  AdEventType,
} from 'react-native-google-mobile-ads';
import {useSelector} from 'react-redux';
import LoaderOverlay from '../Components/LoaderOverlay';

const Bottom = createBottomTabNavigator();
const adUnitId = 'ca-app-pub-5298200323843300/1472465353';

const BottomNavigation = ({navigation}) => {
  const interstitialRef = useRef(InterstitialAd.createForAdRequest(adUnitId));
  const isSubscribed = useSelector(state => state.subscription.isSubscribed);
  const [loadingAd, setLoadingAd] = useState(false); // ✅ Loading state

  const handlePlusPress = () => {
    if (isSubscribed) {
      navigation.navigate(NavigationRoutes.Chore);
      return;
    }

    const interstitial = interstitialRef.current;
    setLoadingAd(true); // ✅ Show loading overlay

    const loadedListener = interstitial.addAdEventListener(
      AdEventType.LOADED,
      () => {
        interstitial.show();
        setLoadingAd(false); // ✅ Hide when ad is ready
      },
    );

    const closedListener = interstitial.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        cleanupListeners();
        setLoadingAd(false);
        navigation.navigate(NavigationRoutes.Chore);
      },
    );

    const errorListener = interstitial.addAdEventListener(
      AdEventType.ERROR,
      error => {
        console.warn('Interstitial ad failed to load:', error);
        cleanupListeners();
        setLoadingAd(false);
        navigation.navigate(NavigationRoutes.Chore);
      },
    );

    interstitial.load();

    const cleanupListeners = () => {
      loadedListener();
      closedListener();
      errorListener();
    };
  };

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      {loadingAd && <LoaderOverlay />}

      <Bottom.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: style.tabBar,
          tabBarIcon: ({focused}) => {
            let SvgIcon;
            let label;
            switch (route.name) {
              case NavigationRoutes.Dashboard:
                SvgIcon = DashPic;
                label = 'DashBoard';
                break;
              case NavigationRoutes.History:
                SvgIcon = HistoryPic;
                label = 'History';
                break;
              case NavigationRoutes.Family:
                SvgIcon = FamilyPic;
                label = 'Family';
                break;
              case NavigationRoutes.Setting:
                SvgIcon = SettingPic;
                label = 'Setting';
                break;
            }
            if (SvgIcon && label) {
              return (
                <View style={{alignItems: 'center', marginTop: 20, width: 60}}>
                  <SvgIcon
                    width={25}
                    height={25}
                    color={focused ? '#0C2A4E' : '#98A1AA'}
                  />
                  <Text
                    style={{
                      color: focused ? '#0C2A4E' : '#98A1AA',
                      fontSize: 11,
                      fontWeight: '500',
                      marginTop: 2,
                    }}>
                    {label}
                  </Text>
                </View>
              );
            }
          },
        })}>
        <Bottom.Screen
          name={NavigationRoutes.Dashboard}
          component={Dashboard}
        />
        <Bottom.Screen name={NavigationRoutes.History} component={History} />
        <Bottom.Screen
          name="Plus"
          component={() => null}
          options={{
            tabBarButton: props => (
              <TouchableOpacity
                {...props}
                style={style.plusButtonContainer}
                disabled={loadingAd} // ✅ Disable button while loading ad
                onPress={handlePlusPress}>
                <View style={style.plusButton}>
                  <PlusIcon color="white" />
                </View>
              </TouchableOpacity>
            ),
          }}
        />
        <Bottom.Screen name={NavigationRoutes.Family} component={Family} />
        <Bottom.Screen name={NavigationRoutes.Setting} component={Setting} />
      </Bottom.Navigator>
    </View>
  );
};

export default BottomNavigation;

const style = StyleSheet.create({
  tabBar: {
    height: 75,
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 10,
  },
  plusButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  plusButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0C2A4E',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
  },
});
