import React,{useEffect} from 'react';
import { ImageBackground,Image, Text, View } from 'react-native';
import {DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer'
import { getUsername } from '../services';
const Customdrawer = (props) => 
{
    const image = { uri: "https://us.123rf.com/450wm/majcot/majcot1804/majcot180400037/majcot180400037.jpg?ver=6" };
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
        <ImageBackground source={require('../assets/images/blackone.jpg')} style={{padding:20}}>
            <Image style={{height:80, width:80, borderRadius:40, marginBottom:10}} source={require('../assets/images/avatar.png')}/>
            <Text style={{color:'#fff', fontSize:18, fontFamily:'Roboto-Medium'}}>{username}</Text>
            <Text style={{color:'#fff',  fontFamily:'Roboto-Regular'}}>{role}</Text>
        </ImageBackground>
        <DrawerItemList {...props}/>
    </DrawerContentScrollView>
    <View>
        <Text>Custom Text</Text>
    </View>
    </View>
    )
}
;

export default Customdrawer;
