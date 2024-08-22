
import React, {createContext, useEffect, useState} from 'react';
import { StyleSheet, Text, View,StatusBar, TouchableOpacity,ScrollView,Image,ImageBackground } from 'react-native'
import { TextInput } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as Animatable from 'react-native-animatable';
import {image} from './images';
import {styles} from './styles';
import {Card} from "react-native-shadow-cards";
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {images} from './images';
import {ms,mm,ca,r,s} from './images';

// import Colors from '../Colors'

const Welcomescreens = ({ navigation }) =>{
    // setTimeout(() => {
    //     navigation.replace('Onbording')
    // }, 3000)
    const [isFocus, setIsFocus] = useState(false);
    return (
        <ImageBackground source={images}  style={{flex:1,height:100}}>
        <View style={{flex:1,position:"absolute",width:'100%', height: '100%', left:0,top:0,backgroundColor:'linear-gradient(18.52deg, rgba(170, 131, 0, 0.4) -5.2%, rgba(247, 195, 20, 0.4) 92.43%)'}} >
            {/* <Image source={require('../../assets/images/icon.png')} style={{position: 'absolute',width: 51.34,height: 51.34,left: 283.71,top: 53.17,background: '#F7C314'}}  />  */}

            <View style={{display: 'flex',flexDirection: 'row',gap: 10,alignItems: 'center',position: 'absolute',boxSizing: 'border-box',width: 119,height: 32,left: 278,top: 37,backgroundColor: '#F9FAFB',paddingBottom: 4, paddingTop: 4,paddingLeft: 9,paddingRight: 10,borderColor: '#D1D5DB',borderWidth:1, borderRadius: 50}} >
           <Text style={{color:"#9CA3AF"}}>Status: </Text>
            <Text style={{width: 73,height: 14, color: 'blue',lineHeight: 14,fontWeight: '400',fontSize: 14,fontFamily: 'Roboto',fontStyle: 'normal'}}>online</Text> 
              
           
            </View>     
           
         
           
          <View style={{ borderRadius:0,backgroundColor:"#ede4e4",width: '100%',top: 0,marginTop:95, height: 912}}>
            
      <View style={[{marginTop:2}]}>
      <Text style={{display: 'flex',alignItems: 'center',width:263,height: 50,fontFamily:'Lato',fontStyle:'normal',fontWeight:'700',fontFeatureSettings: 'liga off', left:13,fontSize:24,lineHeight: 40,color:'#1E1E1E'}}>Welcome John,</Text>
      
      <Text style={{display: 'flex',alignItems: 'center',width:294,height: 24,fontFamily:'Lato',fontStyle:'normal',fontWeight:'400',fontSize:16,lineHeight: 24,left:13,color:'#1E1E1E'}}>Please select a module to continue </Text>
      {/* <Text style={{display: 'flex',alignItems:'flex-end',top: '20%',height: 51.34,fontFamily:'Lato',fontStyle:'normal',fontWeight:'700',fontSize:40,lineHeight: 40,color:'#1E1E1E',}}></Text> */}


    <View style={{boxSizing: 'border-box',position: 'absolute',width: 358,height: 100,left: 20,top: 105,backgroundColor: '#fff', borderRadius: 8}}>

    <Image source={mm} style={{position: 'absolute',width:52,height:65, left: '5.67%',right: '16.67%',background:' #000000',fontWeight:'bold', top: '17.33%', bottom: '8.33%'}}  />


      <Text
          style={{position: 'absolute',width:129,height: 23,left: 89,fontWeight: '900',top:40,lineHeight: 19,fontSize: 17,fontFamily: 'Roboto',fontStyle: 'normal', color: '#1E1E1E'}}
        >
        Mass Metering
        </Text>
    </View>


    
    <View style={{boxSizing: 'border-box',position: 'absolute',width: 358,height: 100,left: 20,top: 226,backgroundColor: '#fff', borderRadius: 8}}>
    <Image source={ms} style={{position: 'absolute',width:52,height:65, left: '5.67%',right: '16.67%',background:' #000000',fontWeight:'bold', top: '17.33%', bottom: '8.33%'}}  />


      <Text
          style={{position: 'absolute',width:300,height: 23,left: 89,fontWeight: '900',top:40,lineHeight: 19,fontSize: 17,fontFamily: 'Roboto',fontStyle: 'normal', color: '#1E1E1E'}}
        >
         Meter Information System
        </Text>
    </View>



    <View style={{boxSizing: 'border-box',position: 'absolute',width: 358,height: 100,left: 20,top: 346,backgroundColor: '#fff', borderRadius: 8}}>
    <Image source={r} style={{position: 'absolute',width:53,height:63, left: '6.67%',right: '16.67%',background:' #000000',fontWeight:'bold', top: '20.33%', bottom: '8.33%'}}  />


      <Text
          style={{position: 'absolute',width:300,height: 23,left: 100,fontWeight: '900',top:40,lineHeight: 19,fontSize: 17,fontFamily: 'Roboto',fontStyle: 'normal', color: '#1E1E1E'}}
        >
          Report
        </Text>
    </View>


    
    <View style={{boxSizing: 'border-box',position: 'absolute',width: 358,height: 100,left: 20,top: 466,backgroundColor: '#fff', borderRadius: 8}}>
    <Image source={ca} style={{position: 'absolute',width:63,height:50, left: '5.67%',right: '16.67%',background:' #000000',fontWeight:'bold', top: '20.33%', bottom: '8.33%'}}  />


      <Text
          style={{position: 'absolute',width:300,height: 23,left: 100,fontWeight: '900',top:40,lineHeight: 19,fontSize: 17,fontFamily: 'Roboto',fontStyle: 'normal', color: '#1E1E1E'}}
        >
        Commercial activities
        </Text>
    </View>



    <View style={{boxSizing: 'border-box',position: 'absolute',width: 358,height: 100,left: 20,top: 588,backgroundColor: '#fff', borderRadius: 8}}>

    <Image source={s} style={{position: 'absolute',width:66,height:45, left: '5.67%',right: '16.67%',background:' #000000',fontWeight:'bold', top: '20.33%', bottom: '8.33%'}}  />


      <Text
          style={{position: 'absolute',width:300,height: 23,left: 100,fontWeight: '900',top:40,lineHeight: 19,fontSize: 17,fontFamily: 'Roboto',fontStyle: 'normal', color: '#1E1E1E'}}
        >
        Supervisors
        </Text>
    </View>


      

        </View>
            </View>
                     
        
     
          
        </View>
        </ImageBackground>
        
    );
};

export default Welcomescreens;