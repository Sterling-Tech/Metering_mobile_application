
import React, {createContext, useEffect, useState} from 'react';
import { StyleSheet, Text, View,StatusBar, TouchableOpacity,ScrollView,Image,ImageBackground } from 'react-native'
import { TextInput } from 'react-native-gesture-handler';
import {images} from './images';
import {mapicon} from './images';

// import Colors from '../Colors'

const meterCapture = ({ navigation }) =>{
    // setTimeout(() => {
    //     navigation.replace('Onbording')
    // }, 3000)
    const [isFocus, setIsFocus] = useState(false);
    return (
        <ImageBackground source={images}  style={{flex:1,height:100}}>
        <View style={{flex:1,position:"absolute",width:'100%', height: '100%', left:0,top:0,backgroundColor:'linear-gradient(18.52deg, rgba(170, 131, 0, 0.4) -5.2%, rgba(247, 195, 20, 0.4) 92.43%)'}} >
            {/* <Image source={require('../../assets/images/icon.png')} style={{position: 'absolute',width: 51.34,height: 51.34,left: 283.71,top: 53.17,background: '#F7C314'}}  />  */}
 {/* <Text style={{color:"#000", left:-90}}>Status: </Text> */}
            <View style={{display: 'flex',flexDirection: 'row',gap: 10,alignItems: 'center',position: 'absolute',boxSizing: 'border-box',width: 119,height: 32,left: 278,top: 37,backgroundColor: '#F9FAFB',paddingBottom: 4, paddingTop: 4,paddingLeft: 9,paddingRight: 10,borderColor: '#D1D5DB',borderWidth:1, borderRadius: 50}} >
           
           
           <Text style={{color:"#9CA3AF"}}>Status: </Text>
            <Text style={{width: 73,height: 14, color: 'blue',lineHeight: 14,fontWeight: '400',fontSize: 14,fontFamily: 'Roboto',fontStyle: 'normal'}}>online</Text> 
              
           
            </View>     
           
         
           
          <View style={{ borderRadius:0,backgroundColor:"#ede4e4",width: '100%',top: 0,marginTop:95, height: 912}}>
            
      <View style={[{marginTop:-70,left:6}]}>



      <Text style={{position: 'absolute', display: 'flex',alignItems: 'center',top: 79,width:200,height: 18,fontFamily:'Lato',fontStyle:'normal',fontWeight:'400', left:265.87,fontSize:10.7891,lineHeight: 18,color:'#1E1E1E'}}>
      <Image source={mapicon} style={{width: 6.92,height: 9.89}}  /> 5.1216° N, 7.3733° E
        
        </Text>



      <Text style={{position: 'absolute',display: 'flex',top: 107,alignItems: 'center',width:392,height: 24,fontFamily:'Lato',fontStyle:'normal',fontWeight:'400',fontSize:16,lineHeight: 24,left:23,color:'#1E1E1E'}}>Please Input Customer Account Number</Text>
      {/* <Text style={{display: 'flex',alignItems:'flex-end',top: '20%',height: 51.34,fontFamily:'Lato',fontStyle:'normal',fontWeight:'700',fontSize:40,lineHeight: 40,color:'#1E1E1E',}}></Text> */}

      <View style={{position: 'absolute',left:3,top: 155,height: 72,width: 390}}>




                {/* <Text style={{width: 198,height: 24,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '400', marginTop : -50,fontSize: 16,lineHeight: 24,color: '#1E1E1E'}}>Please login to continue </Text> */}
                    <Text style={{height: 16,width: 252,left:18,color:'#3A3A3A',lineHeight: 16,fontSize: 13,fontStyle: 'normal',fontFamily: 'Lato',  fontWeight:'900'}}>Customer Account Number*</Text>
                    <Text></Text>
                    <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center', marginLeft:13, borderColor:'#000',backgroundColor:'#ededed',width:'95%',borderRadius:10,height:58,paddingLeft:20}} >
                        

                    

                        <TextInput style={{borderWidth: 1, borderColor:'#475569', boxSizing: 'border-box',position: 'absolute',bottom: 0,top: 0,right: 0,left: 0,borderRadius: 15,backgroundColor: '#FFFFFF'}} placeholderTextColor="#000" />
                        {/* <Icon name="envelope" size={20} color="#818181" /> */}
                    </View>
                    {/* <Text style={{color:"#F52424",fontSize:12,left:19, height:16,fontFamily: 'Lato',fontWeight: '700'}}>Must be @abapower.com or @geometricpower.com</Text> */}
                
                </View>
       

                <View style={{borderColor:'#475569', borderWidth:1, boxSizing:'border-box',position: 'absolute',borderRadius: 15,backgroundColor: '#fff',bottom: 0,height:450, top: 260, right: 21,left: 16,}}>
                    
        
                    <Text style={{position: 'absolute',top: 20,left: 120,height: 16,width: 200,fontFamily: 'Lato',color: '#3A3A3A',lineHeight: 16,fontSize: 15,fontWeight: '800',fontStyle: 'normal'}}>Customer Details</Text>
                    



                    
                    <Text style={{position: 'absolute',width: 350,height: 29,left: 20,top: 45,fontFamily: 'Lato',fontStyle: 'italic',fontWeight: '400',fontSize: 11.8,lineHeight: 14,display: 'flex',color: '#A0A0A0',alignItems: 'center',}}>Below are the customer details associated with this account</Text>

              
                    <Text style={{position: 'absolute',width: 340,height: 17,left: 20,top: 100,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                     Customer Name: Mary Jane
                    </Text>
                    <Text style={{position: 'absolute',width: 340,height: 17,left: 20,top: 150,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Cutomer Address: 44 Lorem Ipsum dolor
                    </Text>
                    <Text style={{position: 'absolute',width: 390,height: 17,left: 20,top: 200,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Customer Account Number: 2349998764
                    </Text>
                    <Text style={{position: 'absolute',width: 340,height: 17,left:20,top: 250,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Source Feeder: 33kv
                    </Text>
                    <Text style={{position: 'absolute',width: 340,height: 17,left: 20,top: 300,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Feeder Name: Lorem ipsum
                    </Text>

                    <Text style={{position: 'absolute',width: 340,height: 17,left:20,top: 350,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Transformer Name: Sit amet dolor
                    </Text>

                    <Text style={{position: 'absolute',width: 340,height: 17,left: 20,top: 400,fontFamily: 'Lato',fontStyle: 'normal',fontWeight: '600',fontSize: 17,lineHeight: 17,color: '#3A3A3A'}}>
                    Service Base Tariff Band: Sit amet dolor
                    </Text>
                
                </View>

      

        </View>
            </View>
                     
        
     
          
        </View>
        </ImageBackground>
        
    );
};

export default meterCapture;