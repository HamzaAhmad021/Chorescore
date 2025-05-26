// App/Redux/subscriptionSlice.js
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  points: null,
  pointsList: [],
};
const pointsHistorySlice = createSlice({
  name: 'pointsHistory',
  initialState,
  reducers: {
    setPoints(state, action) {
      state.points = action.payload;
    },
    setPointsList(state, action) {
      state.pointsList = action.payload;
    },
  },
});

export const {setPoints, setPointsList} = pointsHistorySlice.actions;
export default pointsHistorySlice.reducer;
