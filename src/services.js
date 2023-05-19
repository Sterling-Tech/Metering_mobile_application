import AsyncStorage from '@react-native-async-storage/async-storage';
export const isLoggedin = async () =>{
  
    try{
    const token = await AsyncStorage.getItem('userIn');
   console.log('servicetoken', token);
    const user = await AsyncStorage.getItem('userInfo');
    console.log('serviceuser', user);
    return {
        token,
        user

    }
   
  }
  catch(e){
    //handle error display
    console.log('error',e.message)
  
  }
  }
  export const logout = async () =>{
    try{
   
     await AsyncStorage.removeItem('userIn');
     await AsyncStorage.removeItem('userInfo');
     
    
    }
    catch(e){
      console.log(e);
    }
    
}
export const getUsername = async () =>{
  try{
  const user = await AsyncStorage.getItem('userInfo');
  console.log('oi', user);
  return (JSON.parse(user));
  }
  catch(e){
    console.log('error', e.message);

  }
}
export function validateinputfaulsyvalue(input){
  for (const key in input) {
 if (!input[key]) {
   throw new Error(`${key} is required`);
   
 }
}      
}