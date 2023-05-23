/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Text, View, Image, TouchableOpacity } from "react-native";
import styles from './styles';
import CustomButton from '../../component/CustomButton/CustomButton';
// import { NativeBaseProvider } from 'native-base';
import {height, width} from 'react-native-dimension';

// import logo from '../../assets/images/logo.png';
import icona  from '../../assets/images/icona.png';
import iconb  from '../../assets/images/iconb.png';
import iconc  from '../../assets/images/iconc.png';
import icons  from '../../assets/images/icons.png';
// import icond  from '../../assets/images/icond.png';

export default function Swetch({navigation}) {

  return (
    // <NativeBaseProvider>
    <View style={styles.container}>
      <View style={styles.top}></View>

      <View style={styles.middle}>
        <Text style={styles.textContainer}>A P L E</Text>

        <View style={[styles.formArea, styles.shadowProp]}>
          {/* <Text style={[styles.textContainer, styles.signin]}>Download Info</Text> */}
          <View style={styles.mainForm}>
        
        

             <View style={styles.loginAs}>
              {/* <Text style={styles.loginText}>Login as</Text> */}
             
              <TouchableOpacity  onPress={() => navigation.navigate('Online')} >
              <View style={styles.iconText}>
                <Image style={{width:100,height:100}} source={icons}/>
                <CustomButton text="Online"   type="SECONDARY" onPress={() => navigation.navigate('Online')}/>
              </View>
              </TouchableOpacity>

              <TouchableOpacity  onPress={() => navigation.navigate('Offline')} >
              <View style={styles.iconText}>
                <Image style={{width:100,height:100}} source={icona}/>
                <CustomButton text="Offline"  type="SECONDARY" onPress={() => navigation.navigate('Offline')}/>
              </View>
              </TouchableOpacity>
              
            </View>
            {/* <View style={styles.loginAs}> */}
              {/* <Text style={styles.loginText}>Login as</Text> */}
              {/* <TouchableOpacity  onPress={() => navigation.navigate('API')} >
              <View style={styles.iconText}>
                <Image style={{width:100,height:100}} source={iconb}/>
                <Text style={styles.cboxText}>Technical Feasibility</Text>
              </View>
              </TouchableOpacity>
              <TouchableOpacity  onPress={() => navigation.navigate('API')} >
              <View style={styles.iconText}>
                <Image style={{width:100,height:100}} source={iconc}/>
                <Text style={styles.cboxText}>Settings</Text>
              </View>
              </TouchableOpacity> */}
              
            {/* </View> */}

            {/* <View style={styles.Button}>
              <Button block style={styles.mainBtn}>
                <Text style={styles.btnText} onPress={()=> alert("downloading....")}>Submit</Text>
              </Button>
            </View>  */}
          </View>
        </View>
      </View>
      <View style={styles.bottom}></View>
    </View>
    // </NativeBaseProvider>
  );
}

