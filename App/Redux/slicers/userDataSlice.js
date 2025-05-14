import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  user: null,
  apiKey: null,
  family: null,
};
const userDataSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.user = action.payload;
    },
    setFamilyList: (state, action) => {
      state.family = action.payload;
    },
    setApiKey: (state, action) => {
      state.apiKey = action.payload;
    },
    resetUserData: () => initialState,
  },
});

export const {setUserData, setFamilyList, setApiKey, resetUserData} =
  userDataSlice.actions;

export default userDataSlice.reducer;
