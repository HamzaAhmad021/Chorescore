import {combineReducers, createStore} from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistStore, persistReducer} from 'redux-persist';
import userDataSlice from './slicers/userDataSlice';
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['userData'],
};
const rootReducer = combineReducers({
  userData: userDataSlice,
});
export const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
