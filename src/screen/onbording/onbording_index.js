import React from 'react'
import { StyleSheet, Text, View,StatusBar,Image,ImageBackground,TouchableOpacity } from 'react-native'
import Colors from '../Colors'
import { SafeAreaView } from 'react-native-safe-area-context';
import {HeroImage} from '../../assets';
import * as Animatable from 'react-native-animatable';
import {isLoggedin} from '../../services';
// 000CC9
const Onbording = ({navigation}) => {
    const [login, SetLogin] = React.useState(false);  
    React.useEffect(()=>{
       (async () =>{ 
        let islogin = await isLoggedin();
        var {user, token} = islogin;
        user = JSON.parse(user);
      if(!user || !token){
        SetLogin(false);
      }
      else{
        SetLogin(true);
      }
        console.log('userstt', user);
        
      })()     
    
      },[]);
    return (
            <SafeAreaView className="bg-white flex-1 relative">
                <View className="flex-row px-6 mt-8 items-center space-x-2">
                    <View className="w-16 h-16 bg-black rounded-full items-center justify-center">
                        <Text className="text-[#007ec7] text-3xl font-semibold">Go</Text>
                    </View>
                        <Text className="text-[#2A2B4B] text-3xl font-semibold">APLE</Text>
                </View>
                <View className="px-6 mt-8 space-x-3">
                    <Text className="text-[#3C6072] text-[42px]">Enjoy the Aple</Text>
                    <Text className="text-[#007ec7] text-[38px] font-bold">Good Moments</Text>
                    <Text className="text-[#3C6072] font-base">Aple Moments</Text>
                </View>
                    <View className="w-[400px] h-[420px] bg-[#007ec7] rounded-full absolute bottom-36 -right-36"></View>
                   <View className="w-[400px] h-[420px] bg-[#0170b0] rounded-full absolute -bottom-28 -left-36"></View>
                    <View className="flex-1 relative items-center justify-center">
                        <Animatable.Image animation="fadeIn" easing="ease-in-out" source={HeroImage} className="w-full h-full object-cover mt-20"/>
                    <TouchableOpacity onPress={()=>{if(login){return navigation.navigate("Swetch")}else{return navigation.navigate("Login")}}} className="absolute bottom-20 w-24 h-24 border-l-2 border-r-2 border-t-4 border-[#0063c7] rounded-full items-center justify-center">
                        <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"} className="w-20 h-20 items-center justify-center rounded-full bg-[#007ec7]">
                            <Text className="text-gray-50 text-[36px] font-semibold">Go</Text>
                        </Animatable.View>
                    </TouchableOpacity> 
                    </View>

                   
            </SafeAreaView>


    )
}

export default Onbording

const styles = StyleSheet.create({
    input:{
        position:'relative',
        height:'100%',
        width:'90%',
        fontFamily:'OpenSans-Medium',
        paddingLeft:20,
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
        marginBottom:20
    },
    social_img:{
        width:31,
        height:31,
        borderRadius:20,
        marginLeft:15
    }
})