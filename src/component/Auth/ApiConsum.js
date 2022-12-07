import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, {createContext, useEffect, useState} from 'react';
import {ApiManager, ApiUrl} from '../Auth/url';

export const AuthContext = createContext();

export const AuthProvider = ({navigation}) => {
    const [userInfo,setUserInfo] = useState({})
    const [isLoading, setIsLoading] = useState(false);
    const [splashLoading, setSplashLoading] = useState(false);




  const login = (username, password, navigation) => {
      setIsLoading(true);
  
      axios
        .post(`${ApiUrl}/customer/login/res.users`, {
          username,
          password,
        })
        .then(res => {
          let userInfo = res.data;
          // console.log(userInfo);
          setUserInfo(userInfo);
          AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
          setIsLoading(false);
          navigation.navigate("Customerselect")
        })
        .catch(e => {
          console.log(`login error ${e}`);
          setIsLoading(false);
        });
    };
  
    const logout = () => {
      setIsLoading(true);
      AsyncStorage.removeItem('userInfo');
      setUserInfo({});
      setIsLoading(false);
  
    };

//   const BU = (navigation) => {
//     axios
//       .get(`${ApiManager}/get-all-feeders`, {
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
//         },     
//       })
//       .then(res => {
//         let userInfo = res.data;
//         console.log(userInfo);
//         setUserInfo(userInfo);
//         AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
//         setIsLoading(false);
//         navigation.navigate("Customerselect")
//       })
//       .catch(e => {
//         console.log(`login error ${e}`);
//         setIsLoading(false);
//       });
//   };
// useEffect(() => {
//     BU();
// }, []);
  return (
    <AuthContext.Provider
      value={{
        isLoading,
        userInfo,
        // userInf,
        // payment,
        // userInfos,
        splashLoading,
        // account,
        // BU,
        // register,
        login,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  );
};