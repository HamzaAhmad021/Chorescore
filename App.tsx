import 'react-native-gesture-handler'
import React from 'react';
import StackNavigation from './App/Navigation/StackNavigation';
import { Provider } from 'react-redux';
import { persistor, store } from './App/Redux/store'
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  return (
    <PersistGate persistor={persistor}>
    <Provider store={store}>
      <StackNavigation />
    </Provider>
    </PersistGate>
  )
};
export default App;