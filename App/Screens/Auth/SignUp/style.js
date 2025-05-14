import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../Assets/Themes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.OffWhiteSmoke,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  screen: {
    flex: 1,
    //marginHorizontal: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginLeft: 10,
  },
  text: {
    fontSize: 14,
    color: COLORS.grayScale,
    marginTop: 10,
  },
  /*inputExtra: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginTop: 5
  },*/
  email: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginTop: 15,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.ParrotGreen,
    textDecorationLine: 'underline',
    textAlign: 'right',
    marginTop: 5,
  },
  btnExtra: {
    backgroundColor: COLORS.ParrotGreen,
    marginTop: 20,
    marginBottom: 10,
  },
  textExtraStyle: {
    color: COLORS.grayScale,
    fontSize: 16,
    fontWeight: '600',
  },
  accountText: {
    color: COLORS.grayScale,
    fontSize: 13,
    fontWeight: '400',
  },
  signUpText: {
    color: COLORS.ParrotGreen,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
  },
});
export default styles;
