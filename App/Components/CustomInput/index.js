import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text, Platform} from 'react-native';
import styles from './style';
import OpenEyeIcon from 'react-native-vector-icons/Feather';
import CloseEyeIcon from 'react-native-vector-icons/Feather';
import {COLORS} from '../../Assets/Themes';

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
  secureTextEntry,
  isPasswordInput,
  editable = true,
  error = false,
  errorMsg = '',
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  return (
    <>
      <View
        style={[
          styles.inputView,
          containerStyles,
          {borderColor: error ? 'red' : 'transparent'},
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
          secureTextEntry={!isPasswordVisible}
        />
        {isPasswordInput && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={styles.eyeIconContainer}>
            {isPasswordVisible ? (
              <CloseEyeIcon
                name="eye-off"
                size={23}
                color={COLORS.grey}
                style={{marginRight: 15}}
              />
            ) : (
              <OpenEyeIcon
                name="eye"
                size={23}
                color={COLORS.grey}
                style={{marginRight: 15}}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.Text}>{errorMsg}</Text>}
    </>
  );
};

export default CustomIconInput;
