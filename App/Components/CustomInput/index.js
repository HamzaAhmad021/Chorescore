import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text, Platform} from 'react-native';
import OpenEyeIcon from 'react-native-vector-icons/Feather';
import CloseEyeIcon from 'react-native-vector-icons/Feather';
import {COLORS} from '../../Assets/Themes';
import styles from './style';

const CustomIconInput = ({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  placeholderTextColor,
  additionalStyle,
  autoCaptial = false,
  containerStyles,
  cursorColor,
  maxLength,
  secureTextEntry = false,
  editable = true,
  error = false,
  errorMsg = '',
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => setIsPasswordVisible(prev => !prev);

  const isPasswordField = secureTextEntry;

  return (
    <>
      <View
        style={[
          styles.inputView,
          containerStyles,
          {borderColor: error ? 'red' : 'transparent'},
          {backgroundColor: !editable ? COLORS.lightGrey : COLORS.white},
        ]}>
        <TextInput
          style={[styles.input, additionalStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={placeholderTextColor}
          cursorColor={cursorColor}
          maxLength={maxLength}
          autoCapitalize={autoCaptial}
          editable={editable}
          secureTextEntry={isPasswordField && !isPasswordVisible}
        />
        {isPasswordField && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={styles.eyeIconContainer}>
            {isPasswordVisible ? (
              <OpenEyeIcon
                name="eye"
                size={23}
                color={COLORS.grey}
                style={{marginRight: 15}}
              />
            ) : (
              <CloseEyeIcon
                name="eye-off"
                size={23}
                color={COLORS.grey}
                style={{marginRight: 15}}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      {error && errorMsg ? <Text style={styles.Text}>{errorMsg}</Text> : null}
    </>
  );
};

export default CustomIconInput;
