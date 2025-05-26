import {combineReducers, createStore} from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistStore, persistReducer} from 'redux-persist';
import userDataSlice from './slicers/userDataSlice';
import subscriptionSlice from './slicers/subscriptionSlice';
import pointsHistorySlice from './slicers/pointsHistorySlice';
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['userData', 'subscription', 'pointsHistory'],
};
const rootReducer = combineReducers({
  userData: userDataSlice,
  subscription: subscriptionSlice,
  pointsHistory: pointsHistorySlice,
});
export const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
