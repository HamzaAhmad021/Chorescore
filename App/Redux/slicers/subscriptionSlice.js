// App/Redux/subscriptionSlice.js
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isSubscribed: false,
};
const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscriptionStatus(state, action) {
      state.isSubscribed = action.payload;
    },
  },
});

export const {setSubscriptionStatus} = subscriptionSlice.actions;
export default subscriptionSlice.reducer;
