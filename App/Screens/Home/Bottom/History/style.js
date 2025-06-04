import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../../Assets/Themes';

const styles = StyleSheet.create({
  Container: {
    backgroundColor: COLORS.OffWhiteSmoke,
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 50 : 0,
  },
  Screen: {
    flex: 1,
  },
  headerName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.grayScale,
    textAlign: 'center',
  },
  Header: {
    marginVertical: 10,
    marginHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.grayScale,
    marginTop: 10,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  days: {
    fontSize: 14,
    fontWeight: '400',
    color: '#0C2A4EB2',
  },
  historyView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F3FFE3',
    borderRadius: 15,
    marginTop: 15,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.grayScale,
  },
  BoxContainer: {
    borderRadius: 17,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
    marginVertical: 5,
    padding: 13,
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.grayScale,
    paddingVertical: 10,
  },
  points: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.grayScale,
  },
  numbers: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  smallBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    justifyContent: 'center',
  },
});
export default styles;
