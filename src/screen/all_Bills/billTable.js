
import React, {useEffect,useContext, useState} from 'react';
import {useWindowDimensions, FlatList, Animated, StyleSheet, Text, ScrollView,View,StatusBar,Image,TextInput, TouchableOpacity, ImageBackground, ActivityIndicator, Button } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import * as Animatable from 'react-native-animatable';
// import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import base64 from 'react-native-base64';
import axios from 'axios';
import {ApiUrl} from '../../component/Auth/url';
import { Buffer } from 'buffer';
import { useNavigation,useTheme} from '@react-navigation/native';
import { TabView, SceneMap } from 'react-native-tab-view';
// import SQLite from 'react-native-sqlite-storage';
import {openDatabase} from 'react-native-sqlite-storage';


const BG_IMG = 'https://media.istockphoto.com/photos/abstract-blue-cyan-background-picture-id995719694?b=1&k=20&m=995719694&s=612x612&w=0&h=YnCNbO97fgYLyp2YhLEovN9-DA9mJUFWGXYi5iIu31o='
const SPACING = 20;
const AVATAR_SIZE = 30;
const ITEM_SIZE = AVATAR_SIZE + SPACING * 3;

const db = openDatabase(
  {
    name: 'MainDB',
  });

const FirstRoute = () => (
  <View style={{ flex: 1, backgroundColor: '#ff4081' }} />
);

const SecondRoute = () => (
  <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);

const renderScene = SceneMap({
  first: FirstRoute,
  second: SecondRoute,
});

const Tables = () => {

    const { colors } = useTheme();

    const theme = useTheme();
  
    const navigations = useNavigation();
    const layout = useWindowDimensions();

    const [index, setIndex] = React.useState(0);

    const [routes] = React.useState([
      { key: 'first', title: 'First' },
      { key: 'second', title: 'Second' },
    ]);

    const [search,setSearch] = useState('');
  
    const [feed,setFeed] = useState([]);
    const [originalfeed,originalsetFeed] = useState([]);
    const [loading,setLoading] = useState(false);
    const [result, setResult] = useState([]);
  
    const [userInfo,setUserInfo] = useState({})
    const [isLoading, setIsLoading] = useState(false);
    const [splashLoading, setSplashLoading] = useState(false);
    
    // const fetchData = ()=>{
  
    //   httpRequest({
    //     url: 'http://157.245.69.172/api/home',
    //       method: 'get'
    //     })
    //     .then((re)=>{
    //     originalsetFeed(re.data)
    //     setFeed(re.data);
    //     setLoading(false)
    //     }).catch(err=>{
    //       Alert.alert("somthing went wrong")
    //     })
    // }

    const searchFilter = (text) => {
      
      if (text) {
        const newData = result.filter((item) => {
          
          const itemData = item.Par ? item.Account.toUpperCase()
                      : ''.toUpperCase();
          
          const textData = text.toUpperCase();
          console.log('this it ',itemData)
          return itemData.indexOf(textData) > -1;
        });
        
        setFeed(newData);
        setSearch(text);
      } else {
        setFeed(originalfeed);
        setSearch(text);
      }
    }



   
    // console.log(result)
    useEffect(() => {
        getData();
    }, []);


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
    const sendDataoffling = () => {

    }
    const Deletedata = (id) => {
      try {
          db.transaction(txn => {
              txn.executeSql(
                  `DELETE FROM Billing_details where id=?`,
                  [id],
                  (sqlTxn : SQLTransaction, res:SQLResultSet) => {
                    getData();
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
        <View style={styles.container}>

        <StatusBar barStyle= { theme.dark ? "light-content" : "dark-content" }/>
      
          <Image
            source={{uri:BG_IMG}}
            style={StyleSheet.absoluteFillObject}
            blurRadius={80}
          />
         {/*  <View style={styles.searchs}>
          <TextInput 
                  placeholder="Search Account Number"
                  placeholderTextColor="#666666"
                  style={[styles.textInput, {
                      color: '#000',
                      fontSize:19,
                      paddingLeft:20
                  }]}
                  autoCapitalize="none"
                  onChangeText={(text) => searchFilter(text)}
                  value={search}
            />
          </View> */}
          {result.length < 1?
            <ActivityIndicator size={"large"} color={"#2FBBF0"}/>
              :
              <FlatList
                data={result}
                keyExtraction={(item,index)=>{return item.id.toString()}}
                // onRefresh={()=>fetchData()}
                // refreshing={loading}
                contentContainerStyle={{
                  padding:SPACING,
                  paddingTop: StatusBar.currentHeight || 42
                }}
                renderItem={({item, index}) => {
                  // <TouchableOpacity onPress={() => navigations.navigate('Notifications', {'screen': 'Details', params: item})}>
                  return <View style={{flexDirection:'row',padding:SPACING, marginBottom:SPACING, backgroundColor:'rgba(255,255,255,0.8)', borderRadius:12,
                      shadowColor:"#000",
                      shadowOffset: {
                        width:0,
                        height:10,
                      },
                      shadowOpacity:.3,
                      shadowRadius:20,
                  }}>
                   
                    <View>
                      <Text style={{fontSize:20, color:'#000',marginBottom:7}}>Account No : <Text style={{fontSize:18, color:'#0099cc'}}>{item.Account}</Text></Text>
                      <Text style={{fontSize:20, color:'#000'}}>Par : <Text style={{fontSize:18, opacity: .7, color:'#0099cc'}}>{item.Par}  <Text style={{fontSize:20, color:'#000'}}> Account ID : <Text style={{fontSize:12, opacity: .8, color:'#0099cc'}}>{item.id}</Text></Text></Text></Text>
                      {/* <Text style={{fontSize:20, color:'#000'}}>latitude : <Text style={{fontSize:12, opacity: .8, color:'#0099cc'}}>20237  <Text style={{fontSize:20, color:'#000'}}>longitude : <Text style={{fontSize:12, opacity: .8, color:'#0099cc'}}>20237</Text></Text></Text></Text> */}
                   
                        
                      <View style={{flexDirection:"row",marginLeft:10}}>
                        <TouchableOpacity onPress={() => sendDataoffling()} >
                        <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:130,height:35,marginBottom:0,marginTop:20,borderColor:'#007ec7'}]}>
                            <Text style={{width:'100%',textAlign:'center',fontSize:15,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Submit Data </Text>
                        </Animatable.View>
                        </TouchableOpacity>
                        
                        <TouchableOpacity onPress={() => Deletedata(item.id)}>
                        <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"red",width:130,height:35,marginBottom:0,marginTop:20,marginLeft:30,borderColor:'red'}]}>
                            <Text style={{width:'100%',marginLeft: 5,textAlign:'center',fontSize:15,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Delete Data </Text>
                        </Animatable.View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  {/* </TouchableOpacity> */}
                }}

              />
          }
    </View>
    )
}

export default Tables

const styles = StyleSheet.create({
    container: {
      flex: 1, 
      backgroundColor:'#666',
    },
  textInput: {
    height:50,
    width:'90%',
    backgroundColor:'#F0F8FF',
    borderRadius:10,
    paddingLeft:15,
    marginTop:20
  },
  searchs: {
    display:'flex',
    alignItems:'center',
  },
  social_btn:{
    height:47,
    width:'100%',
    borderWidth:1,
    borderRadius:10,
    borderColor:'#fff',
    backgroundColor:"#fff",
    flexDirection:'row',
    alignItems:'center',
    marginLeft: 10,
    marginBottom:20
},
  });