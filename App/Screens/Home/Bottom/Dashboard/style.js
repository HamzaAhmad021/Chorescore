import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../../../Assets/Themes';

const styles = StyleSheet.create({
  Container: {
    backgroundColor: COLORS.OffWhiteSmoke,
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
  },
  header: {
    marginTop: 5,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  screen: {
    flex: 1,
    marginHorizontal: 20,
  },
  profileBack: {
    width: 35,
    height: 35,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.grayScale,
  },
  morningText: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  innerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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
  btnExtraStyle: {
    backgroundColor: COLORS.ParrotGreen,
    marginTop: 10,
  },
  textExtraStyle: {
    color: COLORS.grayScale,
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  month: {
    fontSize: 13,
    fontWeight: '400',
    color: COLORS.grayScale,
  },
  view: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.ParrotGreen,
    textDecorationLine: 'underline',
  },
  boyView: {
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
  },
  leaderName: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.grayScale,
  },
  boy: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addView: {
    flexDirection: 'row',
    marginTop: 15,
    paddingHorizontal: 10,
  },

  addText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.grayScale,
  },
  linear: {
    width: '100%',
    // height: '25%',
    borderRadius: 15,
    marginTop: 15,
    padding: 17,
  },
});
export default styles;
