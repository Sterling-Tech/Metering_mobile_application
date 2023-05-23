import * as React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import OfflineCustomer from '../screen/offline/customerSelect/customer_index';

const Drawer =createDrawerNavigator();
const OfflineNavigation =  () => {
  return (
    <Drawer.Navigator screenOptions={{headerShown:false}} >
    <Drawer.Screen name="OfflineCustomer" component={OfflineCustomer}/>
  </Drawer.Navigator>
  );
};

export default OfflineNavigation;