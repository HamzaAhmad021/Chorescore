import React, {useEffect} from 'react';
import {View, Text, Image} from 'react-native';
import styles from './style';
import LinearGradient from 'react-native-linear-gradient';
import ImagePath from '../../../Assets/Images/ImagePath';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {COLORS} from '../../../Assets/Themes';
import {useSelector} from 'react-redux';

const Splash = ({navigation}) => {
  const apiKey = useSelector(state => state?.userData?.apiKey);
  useEffect(() => {
    setTimeout(() => {
      if (apiKey !== null) {
        navigation.reset({
          index: 0,
          routes: [{name: NavigationRoutes.BottomNavigation}],
        });
      } else {
        navigation.reset({
        index: 0,
        routes: [{name: NavigationRoutes.Login}],
      });
      }
    }, 3000);
  }, []);

  return (
    <LinearGradient
      start={{x: 0, y: 0}}
      colors={[COLORS.OffWhite, COLORS.LightSkyBlue, COLORS.LightBlue]}
      style={{flex: 1}}>
      <View style={styles.imageView}>
        <Image source={ImagePath.splash} style={styles.image} />
      </View>
    </LinearGradient>
  );
};
export default Splash;
