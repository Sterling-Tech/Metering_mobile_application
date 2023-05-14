import React,{useEffect} from 'react';
import { ImageBackground,Image, Text, View, TouchableOpacity } from 'react-native';
import {DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer'
import { getUsername } from '../services';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Customdrawer = (props) => 
{
    
    const [username, setUser] = React.useState('');
    const [role, setRole] = React.useState('');
    useEffect(() => {
        (async () =>{    
    setUser((await getUsername()).name);
    setRole((await getUsername()).role_ids);
      })()}, []);
    return (
        <View style={{flex:1}}>
    <DrawerContentScrollView {...props} contentContainerStyle={{backgroundColor:'#8200d6'}}>
        <ImageBackground source={require('../assets/images/blacksix.jpg')} style={{padding:37}}>
            <Image style={{height:80, width:80, borderRadius:40, marginBottom:10}} source={require('../assets/images/avatar.png')}/>
            <Text style={{color:'#fff', fontSize:18, fontFamily:'Roboto-Medium'}}>{username}</Text>
            <View style={{flexDirection:"row"}}>
            <Text style={{color:'#fff',  fontFamily:'Roboto-Regular',marginRight:5}}>{role}</Text>
            <FontAwesome name="briefcase" size={14} color="#fff"/>
            </View>
        </ImageBackground>
        <View style={{flex:1, paddingTop:10, backgroundColor:"#fff"}}>
        <DrawerItemList {...props}/>
        </View>
    </DrawerContentScrollView>
    <View style={{padding:20, borderTopWidth:1,borderTopColor:'#ccc'}}>
        <TouchableOpacity onPress={()=>{}} style={{paddingVertical:15}}>
        <View style={{flexDirection:'row', alignItems:'center'}}>
      
        
        <AntDesign
            
            name="copyright"
            size={22}
          />
        <Text style={{fontSize:15, fontFamily:'Roboto-Medium', marginLeft:5}}>APLE</Text>
        </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>{}} style={{paddingVertical:15}}>
        <View style={{flexDirection:'row', alignItems:'center'}}>
        <Ionicons name='exit-outline' size={22}/>
        <Text style={{fontSize:15, fontFamily:'Roboto-Medium', marginLeft:5}}>Signout</Text>
        </View>
        </TouchableOpacity>
    </View>
    </View>
    )
}
;

export default Customdrawer;
