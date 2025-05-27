import {StyleSheet} from 'react-native';
import {COLORS} from '../../Assests/Themes';

const styles = StyleSheet.create({
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0C2A4E',
    //backgroundColor: 'white',
    borderRadius: 10,
    height: 50,
    paddingHorizontal: 10,
  },
  inputView: {
    // flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    borderWidth: 1,
    marginTop: 10,
  },
  Text: {
    fontSize: 13,
    color: 'red',
    textAlign: 'right',
    marginTop: 5,
    marginBottom: -5,
    marginRight: 5,
  },
});
export default styles;
