import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splashscreen from './splash/splash_index';
import Splashscreenwithoutlogin from './splash/splash_withoutlogin';
import Onbording from './onbording/onbording_index';
import Login from './login/login_Index';
import Customerselect from './customerSelect/customer_index';
import Capture from './cameraCapture/capture';
import Swetch from './AccountSwitch/index';
import Webview from './webview';
import Bills from './all_Bills/bills';
import {isLoggedin} from '../services';
import AsyncStorage from '@react-native-async-storage/async-storage';



const Stack = createNativeStackNavigator();
const StackwithLogin=() =>{
  
  return(
    <Stack.Navigator screenOptions={{headerShown:false}} >
    <Stack.Screen name="Splash" component={Splashscreen}/>
    <Stack.Screen name="Onbording" component={Onbording} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Customer" component={Customerselect} />
    <Stack.Screen name="Capture" component={Capture} />
    <Stack.Screen name="Webview" component={Webview} />
    <Stack.Screen name="Bills" component={Bills} />
    <Stack.Screen name="Swetch" component={Swetch} />
  </Stack.Navigator>

  )

}
const StackwithoutLogin=() =>{
  return(
    <Stack.Navigator screenOptions={{headerShown:false}} >
    <Stack.Screen name="SplashWithoutLogin" component={Splashscreenwithoutlogin}/>
    <Stack.Screen name="Customer" component={Customerselect} />
    <Stack.Screen name="Capture" component={Capture} />
    <Stack.Screen name="Webview" component={Webview} />
    <Stack.Screen name="Bills" component={Bills} />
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
  React.useEffect(()=>{
    /*
    isLoggedin().then((val)=>{
      SetLogin(val)
    })
    */
   (async () =>{ 
    let islogin = await isLoggedin();
    var {user, token} = islogin;
    user = JSON.parse(user);
    console.log('user', user);
  if(!user || !token){
    SetLogin(false);
  }
  else{
    SetLogin(true);
  }
    console.log('user', user);
    
  })()
    
  
  

  
      //const value = isLoggedin();
      //SetLogin(value);
      //console.log('value', login);

    
    

  },[login]);
  
  return (
    <NavigationContainer>
      {
        //console.log('value',login)
        login?<StackwithoutLogin/>:<StackwithLogin/>
      }
     
     
     
    </NavigationContainer>
  );
};

export default Navigation;