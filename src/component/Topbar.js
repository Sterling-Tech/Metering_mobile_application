import React,{useEffect} from 'react';
import { Text, View,StyleSheet, Alert } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import {getUsername} from '../services';
import COLORS from '../const/color';


const Topbar = ({isFocus}) => {
const navigation = useNavigation();
const [username, setUsername] = React.useState('');
useEffect(() =>{
 
  getUsername().then((user)=> setUsername(user.name));

  
 
}, []);
return(
    <View style={{flexDirection:"row",width:'100%',height:'10%',marginTop:-20,paddingLeft:20,paddingRight:20,backgroundColor:"#06141F"}}>
        <View style={{flexDirection:"row",marginTop:30}}>
          <Text>
             <AntDesign
            style={[styles.icon,{borderRadius:6,padding:5}]}
            color={COLORS.white}
            background={"#2960a2"}
            name="fastbackward"
            size={15}
          />
          
          </Text> 
          <Text style={{marginLeft:20,marginTop:-5, fontWeight:'bold',fontSize:16,color:"#fff"}}>
          
           {username}
          
          </Text> 
          <Text style={{marginLeft:20,marginTop:-5, fontWeight:'bold',fontSize:14, color:"#fff"}}>{new Date().toISOString().split("T")[0]}</Text>
        </View>
         
        <View style={{flexDirection:"row",justifyContent:"flex-end",marginTop:30,flex:1}}>
          <Text><AntDesign
            style={[styles.icon,{borderRadius:6,padding:5}]}
            color={isFocus ? 'black' : '#fff'}
            background={"#007ec7"}
            onPress={()=>navigation.openDrawer()}
            name="bars"
            size={15}
          /> </Text> 
        </View>
        </View>
);
}

export default Topbar;
const styles = StyleSheet.create({
   
    icon: {
      marginRight: 5,
    }
  
  });
  
