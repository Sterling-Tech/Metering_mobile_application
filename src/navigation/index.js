import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
//import { createDrawerNavigator } from '@react-navigation/drawer';
import Splashscreen from '../screen/splash/splash_index';
import Splashscreenwithoutlogin from '../screen/splash/splash_withoutlogin';
import Onbording from '../screen/onbording/onbording_index';
import Login from '../screen/login/login_Index';
import Customerselect from '../screen/customerSelect/customer_index';
import Capture from '../screen/cameraCapture/capture';
import Swetch from '../screen/AccountSwitch/index';
import Webview from '../screen/webview';
import Bills from '../screen/all_Bills/bills';
import {isLoggedin} from '../services';
import OfflineCustomer from '../screen/offline/customerSelect/customer_index';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OnlineNavigation from './onlinenavigation';
import OfflineNavigation from './offlinenavigator';
import Splashscreens from '../component/utils/Splashscreens'




const Stack = createNativeStackNavigator();
//const Stack =createDrawerNavigator();
const StackwithLogin=() =>{
  
  return(
    <Stack.Navigator screenOptions={{headerShown:false}} >
    <Stack.Screen name="Splashscreen" component={Splashscreens}/>
    <Stack.Screen name="Splash" component={Splashscreen}/>
    <Stack.Screen name="Onbording" component={Onbording} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Swetch" component={Swetch} />
    <Stack.Screen name="Online" component={OnlineNavigation} />
    <Stack.Screen name="Offline" component={OfflineNavigation}/>
    
  </Stack.Navigator>

  )

}




const Navigation =  () => {
  const [login, SetLogin] = React.useState(false);  
  //const [token, Settoken] = React.useState('');  
  //const [user, Setuser] = React.useState('');  
  /*
  const check = async () =>{
    AsyncStorage.getItem('userIn').then(val => { 
      console.log('val', val);
      Settoken(val);
    });
    Settoken(val);
  
    AsyncStorage.getItem('userInfo').then(vals =>{
      Setuser(vals);
      if(!token || !user){
        SetLogin(false)
    
      }
      else{
        SetLogin(true);
      }
    });
  }
  */
 
  
  return (
    <NavigationContainer>
      {
        //console.log('value',login)
        //login?<StackwithoutLogin/>:<StackwithLogin/>
      }
     <StackwithLogin/>
     
     
    </NavigationContainer>
  );
};

export default Navigation;