import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import styles from './style';
import AddIcon from 'react-native-vector-icons/MaterialIcons';

const CustomButton = ({
  title,
  onPress,
  extraStyle,
  textStyle,
  focused,
  Add = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, extraStyle, focused]}
      disabled={false}
      onPress={onPress}>
      <View style={{flexDirection: 'row'}}>
        {Add && <AddIcon name="person-add-alt-1" size={20} color={'#0C2A4E'} />}
        <Text style={[styles.buttonText, textStyle]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;
