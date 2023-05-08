import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splashscreen from './splash/splash_index';
import Splashscreenwithoutlogin from './splash/splash_withoutlogin';
import Onbording from './onbording/onbording_index';
import Login from './login/login_Index';
import Customerselect from './customerSelect/customer_index';
import Capture from './cameraCapture/capture';
import Webview from './webview';
import Bills from './all_Bills/bills';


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

const isLoggedin = async () =>{
  
  try{
  const token = await AsyncStorage.getItem('userIn');
  const user = await AsyncStorage.getItem('userInfo');
  if(token && user){
      return true
  }
  else{
      return false

  }
}
catch(e){
  //handle error display

}
}

const Navigation = () => {
  
  return (
    <NavigationContainer>
      {isLoggedin()?<StackwithoutLogin/>:<StackwithLogin/>}
     
    </NavigationContainer>
  );
};

export default Navigation;