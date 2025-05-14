import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../Assets/Themes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.OffWhiteSmoke,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  screen: {
    paddingHorizontal: 20,
  },
  contentView: {
    flexGrow: 1,
  },
  title: {
    fontSize: 35,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: COLORS.grayScale,
    marginTop: 10,
  },
  /*inputExtra: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    marginTop: 5
  },*/
  email: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginTop: 10,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.ParrotGreen,
    textDecorationLine: 'underline',
    textAlign: 'right',
    marginVertical: 10,
  },
  btnExtra: {
    backgroundColor: COLORS.ParrotGreen,
  },
  textExtraStyle: {
    color: COLORS.grayScale,
    fontSize: 16,
    fontWeight: '600',
  },
  accountText: {
    color: COLORS.grayScale,
    fontSize: 14,
    fontWeight: '600',
  },
  signUpText: {
    color: COLORS.ParrotGreen,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
});
export default styles;
