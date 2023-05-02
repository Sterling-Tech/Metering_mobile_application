
import React, {useEffect,useContext, useState} from 'react';
import {useWindowDimensions, FlatList, Animated, StyleSheet, Text, ScrollView,View,StatusBar,Image,TextInput, TouchableOpacity, ImageBackground } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import * as Animatable from 'react-native-animatable';
// import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import base64 from 'react-native-base64';
import axios from 'axios';
import {ApiUrl} from '../../component/Auth/url';
import { Buffer } from 'buffer';
import { useNavigation } from '@react-navigation/native';
import { TabView, SceneMap } from 'react-native-tab-view';
// import SQLite from 'react-native-sqlite-storage';
import {openDatabase} from 'react-native-sqlite-storage';
import Tables from './billTable';

// const db = SQLite.openDatabase(
//   {
//       name: 'MainDB',
//       location: 'default',
//   },
//   () => { },
//   error => { console.log(error) }
// );
const db = openDatabase(
  {
    name: 'MainDB',
  });



const Bills = () => {
    const FirstRoute = () => (
        <View style={[styles.container, { backgroundColor: '#ff4081' }]} />
      );
    
    const SecondRoute = () => (
      <View style={{ flex: 1, backgroundColor: '#fff' }} />
    );
    
    // const renderScene = SceneMap({
    //   first: FirstRoute,
    //   second: SecondRoute,
    // });

    const renderScene = ({ route }) => {
        switch (route.key) {
          case 'first':
            return <Tables style={[styles.container, { backgroundColor: '#fff' }]} />
          case 'second':
            return <View style={[styles.container, { backgroundColor: '#ff4081' }]} />
        }
      };
    const layout = useWindowDimensions();

    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
      { key: 'first', title: 'ACCOUNTS' },
      { key: 'second', title: 'ACCOUNTS MAP' },
    ]);


    const navigations = useNavigation();
    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);

    const [userInfo,setUserInfo] = useState({})
    const [isLoading, setIsLoading] = useState(false);
    const [splashLoading, setSplashLoading] = useState(false);
    const [result, setResult] = useState([]);
    // const [par, setPar] = useState('');
   
    // const {isLoading, login} = useContext(ApiConsum);
    // const [formData,setformData] = useState({
    //     email:'',
    //     password:''
    // })
    // setToken(base64.encode(username+password))
    // const auth = new Buffer('username : <SECRETKEYHERE>');
    // const token = auth.toString('base64');

    // const tokens = Buffer.from(username+':'+password, 'utf-8').toString('base64')
    // console.log(tokens)

    // const t = Buffer.from(tokens, 'base64').toString('utf8')
    // console.log(t)
    // 'Authorization': 'Bearer '+Buffer.from(username+':'+password, 'utf-8').toString('base64'),
    // const bodyParam = {
    //     login: username,
    //     password:password,
    //     table: "res_users"
    // };
    // const login = () => {
    //     if (username && password !== null && username && password !== undefined){
    //         setIsLoading(true);
    //         axios
    //         .post(`${ApiUrl}/signin`,bodyParam)
    //         .then(res => {
    //             let userInfo = res.data;
    //             if(userInfo.data.user.user_id !== 'False'){
    //                 //console.log(userInfo)
    //                 setUserInfo(userInfo.data);
    //                 //var tokens = Buffer.from(username+':'+password, 'utf-8').toString('base64')
    //                 var tokens = userInfo.data.token
    //                 AsyncStorage.setItem('userIn', tokens);
    //                 navigations.navigate("Customer",{"param":userInfo.data.user})
    //                 setIsLoading(false);
    //             } else{
    //                 alert("Incorrect Credentials Please Login with Your correct details")
    //                 setIsLoading(false);
    //             }
    //         })
    //         .catch(e => {
    //             if (e.response) {
    //             alert(e.response.data.message)
    //             console.log(e.response.data);
    //             // console.log(e.response.status);
    //             // console.log(e.response.headers);
    //             }
    //             setIsLoading(false);
    //         });
            
    //     } else{
    //         alert("Somthing when't Wrong Please Check Your Credentials.")
    //         }
        
    //     //   .catch(e => {
    //     //     console.log(`login error ${e}`);
    //     //     setIsLoading(false);
    //     //     alert(`Somthing when't Wrong Please Check Your Credentials. ${e}`)
    //     //   });
    //   };

    useEffect(() => {
        getData();
        // getlist()
    }, []);

    // const getlist = () => {

    //         setIsLoading(true);
    //     axios.post(`${ApiUrl}/signin`,bodyParam)
    //         .then(res => {
    //             let userInfo = res.data;
    //             if(userInfo.data.user.user_id !== 'False'){
    //                 //console.log(userInfo)
    //                 setUserInfo(userInfo.data);
    //                 //var tokens = Buffer.from(username+':'+password, 'utf-8').toString('base64')
    //                 var tokens = userInfo.data.token
    //                 AsyncStorage.setItem('userIn', tokens);
    //                 navigations.navigate("Customer",{"param":userInfo.data.user})
    //                 setIsLoading(false);
    //             } else{
    //                 alert("Incorrect Credentials Please Login with Your correct details")
    //                 setIsLoading(false);
    //             }
    //         })
    //         .catch(e => {
    //             if (e.response) {
    //             alert(e.response.data.message)
    //             console.log(e.response.data);
    //             // console.log(e.response.status);
    //             // console.log(e.response.headers);
    //             }
    //             setIsLoading(false);
    //         });
        
    //     //   .catch(e => {
    //     //     console.log(`login error ${e}`);
    //     //     setIsLoading(false);
    //     //     alert(`Somthing when't Wrong Please Check Your Credentials. ${e}`)
    //     //   });
    //   };

    // const getData = () => {
    //     try {
    //         // AsyncStorage.getItem('UserData')
    //         //     .then(value => {
    //         //         if (value != null) {
    //         //             let user = JSON.parse(value);
    //         //             setName(user.Name);
    //         //             setAge(user.Age);
    //         //         }
    //         //     })
    //         db.transaction((tx) => {
    //             tx.executeSql(
    //                 "SELECT Account, Image, Par FROM Billing_details",
    //                 [],
    //                 (tx, results) => {
    //                     console.log("this it",results)
    //                     var len = results.rows.length;
    //                     console.log("this all2",len)
    //                     if (len > 0) {
    //                         var userAccount = results.rows.item(0).Account;
    //                         var userPar = results.rows.item(0).Par;
    //                         console.log("this the acc and par",userAccount, userPar)
    //                         setAccount(userAccount);
    //                         setPar(userPar);
    //                     }
    //                 }
    //             )
    //         })
    //     } catch (error) {
    //         alert(error)
    //         console.log(error);
    //     }
    // }

    // 007ec7
    const getData = () => {
        try {
            // AsyncStorage.getItem('UserData')
            //     .then(value => {
            //         if (value != null) {
            //             let user = JSON.parse(value);
            //             setName(user.Name);
            //             setAge(user.Age);
            //         }
            //     })
            db.transaction(txn => {
                txn.executeSql(
                    `SELECT * FROM Billing_details ORDER BY id DESC`,
                    [],
                    (sqlTxn : SQLTransaction, res:SQLResultSet) => {
                        var len = res.rows.length;
                        if (len > 0) {
                            let result = [];
                            for (let i = 0; i < len; i++){
                                let item = res.rows.item(i);
                                result.push({id:item.id, Account:item.Account, Par:item.Par})
                            }
                            setResult(result);
                            // var userAccount = res.rows.item(0).Account;
                            // var userPar = res.rows.item(0).Par;
                            // console.log("this the acc and par",userAccount, userPar)
                            // setAccount(userAccount);
                            // setPar(userPar);
                        }
                    },
                    error => {
                        console.log("error on getting data"+ error.massage);
                    }
                )
            })
        } catch (error) {
            alert(error)
            console.log(error);
        }
    }
    
    return (
        <>
            {/* login form section */}
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                />
            {/* <Text style={{fontFamily:'OpenSans-Medium',marginLeft: 10,fontSize:9,color:'gray',marginTop:'38%'}} >Copyright © Sterling Technologies.Powered by Sterling SmartCash Collection Aggregator.</Text> */}
       </>
    )
}

export default Bills

const styles = StyleSheet.create({
    input:{
        position:'relative',
        height:'100%',
        width:'91%',
        fontFamily:'OpenSans-Medium',
        paddingLeft:-10,
        color:"#000",
        
    },
    social_btn:{
        height:47,
        width:'100%',
        borderWidth:1,
        borderRadius:25,
        borderColor:'#fff',
        backgroundColor:"#fff",
        flexDirection:'row',
        alignItems:'center',
        marginLeft: 30,
        marginBottom:20
    },
    social_img:{
        width:25,
        height:25,
        marginLeft:15
    }
})