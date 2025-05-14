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
    marginHorizontal: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginLeft: 5,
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
    marginTop: 5,
  },
  btnExtra: {
    backgroundColor: COLORS.ParrotGreen,
    marginTop: 10,
    marginHorizontal: 20,
    marginBottom: 10,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
export default styles;
