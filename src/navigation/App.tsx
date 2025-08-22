import React from 'react';
import {Provider} from 'react-redux';
import store from '../redux/Store/store';
import Home from '../screens/home';
import {Provider as AntProvider} from '@ant-design/react-native';
import enUS from '@ant-design/react-native/lib/locale-provider/en_US';

const App = () => {
  return (
    <Provider store={store}>
      <AntProvider locale={enUS}>
        <Home />
      </AntProvider>
    </Provider>
  );
};

export default App;
