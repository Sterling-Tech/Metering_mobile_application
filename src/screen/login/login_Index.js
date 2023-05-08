
import React, {useContext, useState} from 'react';
import { StyleSheet, Text, ScrollView,View,StatusBar,Image,TextInput, TouchableOpacity, ImageBackground } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import * as Animatable from 'react-native-animatable';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import base64 from 'react-native-base64';
import axios from 'axios';
import {ApiUrl} from '../../component/Auth/url';
import { Buffer } from 'buffer';
import { useNavigation } from '@react-navigation/native';


const Login = () => {
    const navigations = useNavigation();
    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);

    const [userInfo,setUserInfo] = useState({})
    const [isLoading, setIsLoading] = useState(false);
    const [splashLoading, setSplashLoading] = useState(false);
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
    const bodyParam = {
        login: username,
        password:password,
        table: "res_users"
    };
    const login = async() => {
        try{
        if (username && password !== null && username && password !== undefined){
            setIsLoading(true);
            let res = await axios.post(`${ApiUrl}/signin`,bodyParam);
                let userInfo = res.data;
                if(userInfo.data.user.user_id !== 'False'){
                    //console.log(userInfo)
                    setUserInfo(userInfo.data);
                    //var tokens = Buffer.from(username+':'+password, 'utf-8').toString('base64')
                    var tokens = userInfo.data.token
                    await AsyncStorage.setItem('userIn', tokens);
                    await AsyncStorage.setItem('userInfo', JSON.stringify(userInfo.data.user));
                    navigations.navigate("Customer")
                    setIsLoading(false);
                } else{
                    Alert.alert(
                        {
                          title:"Login Error",
                          message:"Incorrect Credentials Please Login with Your correct details",
                          button:[ {
                            text:"OK",
                            onPress: ()=>{
                
                            }
                          }]
                        }
                      );
                   
                    setIsLoading(false);
                }
            
            
            
        } else{
            Alert.alert(
                {
                  title:"Login Error",
                  message:"Somthing when't Wrong Please Check Your Credentials.",
                  button:[ {
                    text:"OK",
                    onPress: ()=>{
        
                    }
                  }]
                }
              );
         
            }
        }
        catch(e){
            if (e.response) {
            alert(e.response.data.message)
            console.log('errors',e.response.data);
            // console.log(e.response.status);
            // console.log(e.response.headers);
            }
            setIsLoading(false);
        }
        
        //   .catch(e => {
        //     console.log(`login error ${e}`);
        //     setIsLoading(false);
        //     alert(`Somthing when't Wrong Please Check Your Credentials. ${e}`)
        //   });
      };


    // 007ec7
    return (
        <ScrollView style={{flex:1,backgroundColor:"#007ec7",flexDirection:'column'}}>
            <StatusBar barStyle="dark-content" height="4px" color="#fff" backgroundColor="#fff" />
            {/* login form section */}
            <Spinner visible={isLoading} />
            <View style={{flex:2,flexDirection:'column',backgroundColor:"#007ec7"}} >


            <View style={{justifyContent:"center",alignItems:'center',textAlign:"center",padding:-15,marginBottom:-15,marginTop:20}}>
                <Animatable.Image animation="fadeIn" easing="ease-in-out"  source={require('../../assets/images/icon1.png')} />
            </View>
                {/* <Text style={{fontFamily:"OpenSans-Regular",fontSize:14,paddingTop:10,color:"#777"}} >I am happy to see you again. You can continue where you left off by logging in</Text> */}

                <View style={{flexDirection:'column',borderRadius:10,marginTop:30,paddingBottom:70,marginLeft:14,marginRight:14,paddingTop:90,backgroundColor:"#fff"}} >
                <View style={{justifyContent:'center',alignItems:'center',color:"#000",marginTop:-30}} >
                        <Text style={{color:"#000",fontSize:28,fontWeight:"bold"}}>HELLO</Text>
                        
                        <Text style={{color:"#000",fontSize:16,lineHeight:50}}>Please Sign in To Your Account</Text>
                </View>
                <View style={{marginTop:35}}>
                    <Text style={{color:'#007ec7',paddingLeft:25,fontWeight:'bold'}}>Email Address..</Text>
                    <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center', marginLeft:19, borderColor:'#000',backgroundColor:'#ededed',width:'90%',borderRadius:10,height:58,paddingLeft:20}} >
                        
                        <TextInput value={username} onChangeText={text => setUsername(text)} style={[styles.input,{border:"none"}]} placeholder="Please enter your email address here.." placeholderTextColor="#818181" />
                        <Icon name="envelope" size={20} color="#818181" />
                    </View>
                    </View>
                    <View style={{marginTop:27}}>
                    <Text style={{color:'#007ec7',paddingLeft:25,fontWeight:'bold'}}>Password..</Text>
                    <View style={{flexDirection:'row',justifyContent:'center', marginLeft:19,alignItems:'center',backgroundColor:'#ededed',width:'90%',borderRadius:10,paddingLeft:20}} >
                        <TextInput value={password} onChangeText={text => setPassword(text)} style={styles.input} placeholder="Please enter your password here.." secureTextEntry={true} placeholderTextColor="#818181" />
                        <Icon name="lock" size={25} color="#818181" />
                    </View>
                    </View>

                    <View style={{width:'95%',marginBottom:15}} >
                        <Text style={{fontSize:17,fontFamily:'OpenSans-SemiBold',
                    color:'#007ec7',alignSelf:'flex-end',paddingTop:15,fontWeight:'bold'}} >Forgot Password?</Text>
                    </View>
                    <View style={{flexDirection:'column',alignItems:'center',width:'95%',marginTop:50}} >
                        <TouchableOpacity onPress={()=>login()} >
                           <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:340,marginBottom:25,borderColor:'#007ec7'}]}>
                            <Animatable.Image animation="fadeIn" easing="ease-in-out"  style={styles.social_img} source={require('../../assets/images/icon.png')} />
                            <Text style={{width:'80%',textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Sign in to Account  </Text>
                       </Animatable.View>
                        </TouchableOpacity>
{/*                         
                        <TouchableOpacity onPress={()=>alert("login in progress")} style={[styles.social_btn,{backgroundColor:"#fff",width:340,marginBottom:0,borderColor:'#007ec7'}]} >
                            <Image style={styles.social_img} source={require('../../assets/images/icon.png')} />
                            <Text style={{width:'80%',textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Sign in with Dumb  </Text>
                        </TouchableOpacity> */}

                       
                    </View>
                    {/* <Buttons  btn_text={"Sign In"} on_press={()=>console.log(formData)} /> */}
                   
                </View>
            </View>

            {/* social login section */}
            
            {/* <Text style={{fontFamily:'OpenSans-Medium',marginLeft: 10,fontSize:9,color:'gray',marginTop:'38%'}} >Copyright © Sterling Technologies.Powered by Sterling SmartCash Collection Aggregator.</Text> */}
        </ScrollView>
    )
}

export default Login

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