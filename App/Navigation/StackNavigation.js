import 'react-native-gesture-handler';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Splash from '../Screens/Auth/Splash';
import {NavigationRoutes} from './NavigationRoutes';
import BottomNavigation from './BottomNavigation';
import Chore from '../Screens/Home/Chore';
import Category from '../Screens/Home/Category';
import Login from '../Screens/Auth/Login';
import SignUp from '../Screens/Auth/SignUp';
import ForgotPassword from '../Screens/Auth/ForgotPassword';
import Profile from '../Screens/Home/Profile';
import InviteFamily from '../Screens/Home/InviteFamily';
import ChangePassword from '../Screens/Home/ChangePassword';

const Stack = createStackNavigator();

const StackNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={NavigationRoutes.Splash}>
        <Stack.Screen
          name={NavigationRoutes.Splash}
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.BottomNavigation}
          component={BottomNavigation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.Chore}
          component={Chore}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.Category}
          component={Category}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.Login}
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.SignUp}
          component={SignUp}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.ForgotPassword}
          component={ForgotPassword}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.Profile}
          component={Profile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.InviteFamily}
          component={InviteFamily}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={NavigationRoutes.ChangePassword}
          component={ChangePassword}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;
