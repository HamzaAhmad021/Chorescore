import {StyleSheet} from 'react-native';
import { COLORS } from '../../../../Assets/Themes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.OffWhiteSmoke,
  },
  Screen: {
    flex: 1,
    marginHorizontal: 20,
  },
  headerName: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.grayScale,
    textAlign: 'center',
  },
  Header: {
    marginVertical: 10,
  },
  text: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.grayScale,
    marginLeft: 10,
  },
});
export default styles;
