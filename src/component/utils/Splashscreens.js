import React from 'react'
import { StyleSheet, Text, View,StatusBar, TouchableOpacity,Image,ImageBackground } from 'react-native'
import { TextInput } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as Animatable from 'react-native-animatable';
import {image} from './images';
import {styles} from './styles';
// import Colors from '../Colors'

const Splashscreens = ({ navigation }) =>{
    // setTimeout(() => {
    //     navigation.replace('Onbording')
    // }, 3000)

    return (
        <ImageBackground source={image} resizeMode="cover" style={{flex:1,justifyContent:"center"}}>
        <View style={{flex:1,position:"absolute",width:'100%', height: '100%', left:0,top:0,backgroundColor:'linear-gradient(18.52deg, rgba(170, 131, 0, 0.4) -5.2%, rgba(247, 195, 20, 0.4) 92.43%)'}} >
            <Image source={require('../../assets/images/icon.png')} style={{position: 'absolute',width: 51.34,height: 51.34,left: 283.71,top: 53.17,background: '#F7C314'}}  />    
            {/* <Text style={{fontFamily:'OpenSans-Bold',fontSize:25, lineHeight:60, color:Colors.white}} >APLE METERING</Text> */}
             <Text style={{position: 'absolute',width:223,height: 12,left: 238,top:108.61,fontFamily:'Roboto',fontStyle:'normal',fontWeight:'900',fontSize:10.4672,lineHeight: 12,color:'#0B7CC1'}}>APL ELECTRIC COMPANY</Text>
           <Text style={{display: 'flex',alignItems:'flex-end',top: '20%',height: 51.34,fontFamily:'Lato',fontStyle:'normal',fontWeight:'700',fontSize:40,lineHeight: 40,color:'#1E1E1E',fontFeatureSettings: 'ligaoff'}}>Welcome !</Text>
         
           
         
                <View style={{marginTop:'50%'}}>
                {/* <Text style={{width: 198,height: 24,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '400', marginTop : -50,fontSize: 16,lineHeight: 24,color: '#1E1E1E'}}>Please login to continue </Text> */}
                    <Text style={{color:'#3A3A3A',paddingLeft:25,fontWeight:'bold'}}>Email Address..</Text>
                    <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center', marginLeft:19, borderColor:'#000',backgroundColor:'#ededed',width:'90%',borderRadius:10,height:58,paddingLeft:20}} >
                        
                        <TextInput style={[styles.input,{border:"none"}]} placeholderTextColor="#818181" />
                        {/* <Icon name="envelope" size={20} color="#818181" /> */}
                    </View>
                    <Text style={{color:"#F52424",fontSize:12,left:19, height:16,fontFamily: 'Lato',fontWeight: '700'}}>Must be @abapower.com or @geometricpower.com</Text>
                </View>
                    <View style={{marginTop:27}}>
                    <Text style={{color:'#3A3A3A',paddingLeft:25,fontWeight:'bold'}}>Password..</Text>
                    <View style={{flexDirection:'row',justifyContent:'center', marginLeft:19,alignItems:'center',backgroundColor:'#ededed',width:'90%',borderRadius:10,paddingLeft:20}} >
                        <TextInput style={styles.input} secureTextEntry={true} placeholderTextColor="#818181" />
                        {/* <Icon name="lock" size={25} color="#818181" /> */}
                    </View>
                    </View>

                
                    <View style={{width: 39,height: 20,fontFamily: 'Lato',marginLeft:15, marginTop:250,fontStyle: 'normal',fontWeight: '700',fontSize: 16,lineHeight: 20,textAlign: "center"}} >
                        <TouchableOpacity >
                           <View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:340,marginBottom:25,borderColor:'#007ec7'}]}>

                            <Text style={{width:70, height:25,textAlign:'center',left:140, alignItems:'center', fontSize:17,lineHeight: 20,fontFamily:'Lato',color:"#fff",fontWeight:"700"}} >Login  </Text>
                       </View>
                        </TouchableOpacity>


                       
                    </View>
               
          
        </View>
        </ImageBackground>
        
    );
};

export default Splashscreens;