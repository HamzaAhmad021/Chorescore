import {StyleSheet} from 'react-native';
import { COLORS } from '../../../../Assets/Themes';

const styles = StyleSheet.create({
  Container: {
    backgroundColor: COLORS.OffWhiteSmoke,
    flex: 1,
  },
  Screen: {
    flex: 1,
    marginHorizontal: 20,
  },
  headerName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.grayScale,
    textAlign: 'center',
  },
  Header: {
    marginVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.grayScale,
    marginTop: 10,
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
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.grayScale,
  },
  BoxContainer: {
    width: '100%',
    //aspectRatio: 1,
    borderRadius: 17,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
    marginVertical: 5,
    padding: 13,
    backgroundColor: COLORS.white,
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
