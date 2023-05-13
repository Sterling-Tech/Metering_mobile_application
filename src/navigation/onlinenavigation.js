import * as React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Customerselect from '../screen/customerSelect/customer_index';
import Capture from '../screen/cameraCapture/capture';
import Webview from '../screen/webview';
import Bills from '../screen/all_Bills/bills';
import BillingstackNavigation from './instantbillingstack';
import Customdrawer from '../component/Customdrawer';




const Drawer =createDrawerNavigator();
const OnlineNavigation =  () => { 
  return (
    <Drawer.Navigator drawerContent={props => <Customdrawer {...props}/>} screenOptions={{headerShown:false}} >
    <Drawer.Screen name="Instant Billing" component={BillingstackNavigation} />
  </Drawer.Navigator>
  );
};

export default OnlineNavigation;