import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import StackNavigation from './App/Navigation/StackNavigation';
import {Provider, useDispatch} from 'react-redux';
import {persistor, store} from './App/Redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import * as RNIap from 'react-native-iap';
import {setSubscriptionStatus} from './App/Redux/slicers/subscriptionSlice';

const itemSkus = ['com.chorescore.adds'];

const AppInner = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const initIAP = async () => {
      try {
        await RNIap.initConnection();
        console.log('IAP connected');

        await RNIap.getProducts({skus: itemSkus});

        const purchases = await RNIap.getAvailablePurchases();
        console.log('Available purchases:', purchases);

        const hasSubscription = purchases.some(purchase =>
          itemSkus.includes(purchase.productId),
        );

        dispatch(setSubscriptionStatus(hasSubscription));
      } catch (err) {
        console.warn('IAP error:', err);
      }
    };

    initIAP();

    return () => {
      RNIap.endConnection();
    };
  }, []);

  return <StackNavigation />;
};

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <AppInner />
      </PersistGate>
    </Provider>
  );
};

export default App;
