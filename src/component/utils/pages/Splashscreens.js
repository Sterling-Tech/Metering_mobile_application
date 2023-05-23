import React from 'react'
import { StyleSheet, Text, View,StatusBar,Image,ImageBackground } from 'react-native'
import {image} from './images';
// import Colors from '../Colors'

const Splashscreens = ({ navigation }) =>{
    // setTimeout(() => {
    //     navigation.replace('Onbording')
    // }, 3000)
    return (
        <ImageBackground source={image} resizeMode="cover" style={{flex:1,justifyContent:"center"}}>
        <View style={{flex:1,flexDirection:'column',justifyContent:'center',alignItems:'center', position:"absolute",width:'100%', height: '100%', left:0,top:0,backgroundColor:'linear-gradient(18.52deg, rgba(170, 131, 0, 0.4) -5.2%, rgba(247, 195, 20, 0.4) 92.43%)'}} >
            <Image source={require('../../assets/images/icon.png')} style={{position: 'absolute',width: 94.32,height: 84.32,left: 160.64,top: 350.28,background: '#F7C314'}}  />    
            {/* <Text style={{fontFamily:'OpenSans-Bold',fontSize:25, lineHeight:60, color:Colors.white}} >APLE METERING</Text> */}
             <Text style={{position: 'absolute',width:'100%',height: '100%',left: 87,top:441.32,fontFamily:'Roboto',fontStyle:'normal',fontWeight:'900',fontSize:17.1901,lineHeight: 20,color:'#0B7CC1'}}>APL ELECTRIC COMPANY</Text>
         
        </View>
        </ImageBackground>
        
    );
};

export default Splashscreens;