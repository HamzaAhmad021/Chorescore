import { ERROR_MSG } from "../Constants/Enum";

export const isValidPassword = password => {
    //const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8}$/;
    const regex = /^(?=.*[A-Za-z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    return regex.test(password);
  };

  export const isValidEmail = email => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  export const validateError = (condition, fieldTitle, errorMsg) => {
    if (!condition) {
      return `${ERROR_MSG.please_enter} ${fieldTitle}.`;
    }
    return errorMsg;
  };