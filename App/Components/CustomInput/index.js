import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Modal, Platform} from 'react-native';
import styles from './style';

const CustomIconInput = ({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  placeholderTextColor,
  additionalStyle,
  cursorColor,
  maxLength,
  editable = true,
}) => {
  return (
    <>
      <TouchableOpacity
        style={styles.inputView}>
        <TextInput
          style={[styles.input, additionalStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={placeholderTextColor}
          cursorColor={cursorColor}
          maxLength={maxLength}
          editable={editable} 
        />
      </TouchableOpacity>
    </>
  );
};

export default CustomIconInput;
