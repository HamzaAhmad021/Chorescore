import {Platform, StyleSheet} from 'react-native';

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
    marginTop: 20,
  },
  BoxContainer: {
    borderWidth: 1,
    borderRadius: 17,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 1,
    marginVertical: 10,
    padding: 13,
  },
  text: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0C2A4E',
    paddingVertical: 10,
  },
  points: {
    fontSize: 14,
    fontWeight: '400',
    color: '#0C2A4E',
  },
  numbers: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0C2A4E',
  },
  smallBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    width: '18%',
    height: 30,
    justifyContent: 'center',
  },
  btnExtraStyle: {
    backgroundColor: '#8BCB34',
    marginHorizontal: 20,
    marginVertical: 20,
  },
  btnTextStyle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0C2A4E',
  },
});
export default styles;
