import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../Assets/Themes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.OffWhiteSmoke,
    paddingTop: Platform.OS === 'ios' ? 50 : 0,
  },
  inputExtra: {
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginTop: 5,
  },
  screen: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginLeft: 10,
    textAlign: 'center',
    width: '75%',
  },
  email: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginTop: 15,
  },
});
export default styles;
