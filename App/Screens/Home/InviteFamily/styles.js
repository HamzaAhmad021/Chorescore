import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../Assets/Themes';

const styles = StyleSheet.create({
  Container: {
    backgroundColor: '#f0fcf4',
    flex: 1,
     paddingTop: Platform.OS === 'ios' ? 50 : 0,
  },
  Screen: {
    flex: 1,
    marginHorizontal: 20,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0C2A4E',
  },
  header: {
    fontSize: 24,
    fontWeight: '600',
    color: '#0C2A4E',
    marginVertical: 20,
  },
  BoxContainer: {
    width: '48%',
    aspectRatio: 1,
    borderWidth: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0C2A4E',
    marginTop: 10,
  },
  inputExtra: {
    marginTop: 10,
  },
  fieldContainer: {
    marginVertical: 20,
  },
  fieldHeader: {
    fontSize: 18,
    color: '#0C2A4E',
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  btnExtra: {
    backgroundColor: COLORS.ParrotGreen,
    marginBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  textExtraStyle: {
    color: COLORS.grayScale,
    fontSize: 16,
    fontWeight: '600',
  },
});
export default styles;
