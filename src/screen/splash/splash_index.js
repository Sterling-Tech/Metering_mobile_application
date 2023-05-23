import React from 'react';
import { StyleSheet, Text, View,StatusBar,Image } from 'react-native'
import Colors from '../Colors'

// import Spinner from 'react-native-loading-spinner-overlay';

const Splashscreen = ({ navigation }) =>{
   
 

    setTimeout(() => {
        navigation.navigate('Onbording')
    }, 3000)
    return (
        <View style={{flex:1,flexDirection:'column',justifyContent:'center',alignItems:'center',backgroundColor:"#007ec7"}} >
            <StatusBar barStyle="light-content" hidden={false} backgroundColor="#007ec7" />
            <Image source={require('../../assets/images/icon.png')} style={{width:130,height:100}}  />    
            <Text style={{fontFamily:'OpenSans-Bold',fontSize:25, lineHeight:60, color:Colors.white}} >APLE METERING</Text>
             {/* <Spinner visible={false} /> */}
        </View>
        
    );
};

export default Splashscreen;