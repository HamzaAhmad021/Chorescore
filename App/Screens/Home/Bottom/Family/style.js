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
  header: {
    marginTop: 5,
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.grayScale,
    textAlign: 'center',
  },
  morningText: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  amount: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  points: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.grayScale,
  },
  memberView: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    width: '30%',
    height: 30,
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.grayScale,
    marginTop: 20,
    marginHorizontal: 20,
  },
  boxContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    borderWidth: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  youText: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.grayScale,
  },
  btnExtraStyle: {
    backgroundColor: COLORS.ParrotGreen,
    marginHorizontal: 20,
    marginVertical: 20,
    paddingHorizontal: 70,
  },
  btnTextStyle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.grayScale,
    marginLeft: 5,
  },
});
export default styles;
