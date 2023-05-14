import * as React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BillingstackNavigation from './instantbillingstack';
import Customdrawer from '../component/Customdrawer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AccountSeperation from '../screen/AccountSeperation';
import Metercertification from '../screen/MeterCertification';
import Validation from '../screen/Validation';



const Drawer =createDrawerNavigator();
const OnlineNavigation =  () => { 
  return (
    <Drawer.Navigator drawerContent={props => <Customdrawer {...props}/>} 
    screenOptions={{headerShown:false,
      drawerActiveBackgroundColor:'#2960a2',
      drawerActiveTintColor:'#fff',
      drawerInactiveTintColor:'#333',
     drawerLabelStyle:{marginLeft: -25, fontFamily:'Roboto-Medium', fontSize:15}}}>
    <Drawer.Screen name="INSTANT BILLING" component={BillingstackNavigation} options={{drawerIcon: ({color})=>(
      <Ionicons name="home-outline" size={22} color={color}/>

  )}} />
  <Drawer.Screen name="ACCOUNT SEPERATION" component={AccountSeperation} options={{drawerIcon: ({color})=>(
      <Ionicons name="duplicate" size={22} color={color}/>

  )}} />
   <Drawer.Screen name="METER CERTIFICATION" component={Metercertification} options={{drawerIcon: ({color})=>(
      <Ionicons name="bulb-sharp" size={22} color={color}/>

  )}} />
  <Drawer.Screen name="VALIDATION" component={Validation} options={{drawerIcon: ({color})=>(
      <Ionicons name="key" size={22} color={color}/>

  )}} />
  </Drawer.Navigator>
  );
};

export default OnlineNavigation;