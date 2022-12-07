import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splashscreen from './splash/splash_index';
import Onbording from './onbording/onbording_index';
import Login from './login/login_Index';
import Customerselect from './customerSelect/customer_index';
import Capture from './cameraCapture/capture';
import Webview from './webview';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}} >
        <Stack.Screen name="Splash" component={Splashscreen}/>
        <Stack.Screen name="Onbording" component={Onbording} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Customer" component={Customerselect} />
        <Stack.Screen name="Capture" component={Capture} />
        <Stack.Screen name="Webview" component={Webview} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;