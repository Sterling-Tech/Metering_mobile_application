import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Customerselect from '../screen/customerSelect/customer_index';
import Capture from '../screen/cameraCapture/capture';
import Webview from '../screen/webview';
import Bills from '../screen/all_Bills/bills';




const Stack =createNativeStackNavigator();
const BillingstackNavigation =  () => { 
  return (
    <Stack.Navigator screenOptions={{headerShown:false}} >
    <Stack.Screen name="Customers" component={Customerselect} />
    <Stack.Screen name="Captures" component={Capture} />
    <Stack.Screen name="Webview" component={Webview} />
    <Stack.Screen name="Bills" component={Bills} />
  </Stack.Navigator>
  );
};

export default BillingstackNavigation;