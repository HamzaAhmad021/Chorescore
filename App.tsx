import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import StackNavigation from './App/Navigation/StackNavigation';
import {Provider} from 'react-redux';
import {persistor, store} from './App/Redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import * as RNIap from 'react-native-iap';

const App = () => {
  useEffect(() => {
    // Initialize IAP connection
    const initIAP = async () => {
      try {
        await RNIap.initConnection();
        console.log('IAP connected');
      } catch (err) {
        console.warn('IAP connection error:', err);
      }
    };

    initIAP();

    // Cleanup IAP connection
    return () => {
      RNIap.endConnection();
    };
  }, []);

  return (
    <PersistGate persistor={persistor}>
      <Provider store={store}>
        <StackNavigation />
      </Provider>
    </PersistGate>
  );
};

export default App;
