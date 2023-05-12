import AsyncStorage from '@react-native-async-storage/async-storage';
export const isLoggedin = async () =>{
  
    try{
    const token = await AsyncStorage.getItem('userIn');
   console.log('token', token);
    const user = await AsyncStorage.getItem('userInfo');
    console.log('user', user);
    return {
        token,
        user

    }
    /*
    if(!token || !user){
      console.log('here');
        return false
    }
    else{
      console('nothere')
        return true
  
    }
    */
  }
  catch(e){
    //handle error display
    console.log('error',e.message)
  
  }
  }