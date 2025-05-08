import 'react-native-gesture-handler';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationRoutes } from './NavigationRoutes';
import Dashboard from '../Screens/Home/Bottom/Dashboard';
import History from '../Screens/Home/Bottom/History';
import Family from '../Screens/Home/Bottom/Family';
import Setting from '../Screens/Home/Bottom/Setting';
import FamilyPic from '../Assets/Svg/FamilyPic.svg';
import HistoryPic from '../Assets/Svg/HistoryPic.svg';
import DashPic from '../Assets/Svg/DashPic.svg';
import SettingPic from '../Assets/Svg/SettingPic.svg';
import PlusIcon from '../Assets/Svg/PlusIcon.svg'; 

const Bottom = createBottomTabNavigator();

const BottomNavigation = ({navigation}) => {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Bottom.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: style.tabBar,
          tabBarIcon: ({ focused }) => {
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
                <View style={{ alignItems: 'center', marginTop: 20, width: 60 }}>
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
        })}
      >
        <Bottom.Screen
          name={NavigationRoutes.Dashboard}
          component={Dashboard}
        />
        <Bottom.Screen
          name={NavigationRoutes.History}
          component={History}
        />
        <Bottom.Screen
          name="Plus"
          component={() => null}
          options={{
            tabBarButton: (props) => (
              <TouchableOpacity
                {...props}
                style={style.plusButtonContainer}
                onPress={()=>navigation.navigate(NavigationRoutes.Chore)}
              >
                <View style={style.plusButton}>
                  <PlusIcon color="white" />
                </View>
              </TouchableOpacity>
            ),
          }}
        />
        <Bottom.Screen
          name={NavigationRoutes.Family}
          component={Family}
        />
        <Bottom.Screen
          name={NavigationRoutes.Setting}
          component={Setting}
        />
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
    //borderRadius: 40
  },
  plusButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5
  },
  plusButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
  },
});
