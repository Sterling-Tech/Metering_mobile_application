import React from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import COLORS from '../../const/color';
import { ScrollView } from 'react-native-gesture-handler';
import CustomInput from '../../component/Custominput';
import Topbar from '../../component/Topbar';
import Toptitle from '../../component/TopTitle';
import CustomButton from '../../component/CustomButton/CustomButton';


const AccountSeperation =()=> {
    return (
       <SafeAreaView style={{backgroundColor: COLORS.white, flex: 1}}>
        
        <Topbar />
        <Toptitle toptile={'ACCOUNT SEPERATION'} subtitle={'Please enter customers account number to validate'}/>
       
        <View style={{paddingHorizontal: 20, flex: 1}}>
        
        <View>
        <CustomInput placeholder="Enter Customer Account" iconName="email-outline" label="Account Number" />
        <CustomInput placeholder="Enter Number of Child Account" iconName="email-outline" label="Number of Child Account" />
        <CustomButton text="Validate Account" type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>
         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
       <ScrollView >
       <CustomInput placeholder="Enter Customer Name " iconName="email-outline" label="Customer Name" />
       <CustomInput placeholder="Enter Customer Address " iconName="email-outline" label="Customer Address" />
       <CustomInput placeholder="Enter Source feeder (33kv)" iconName="email-outline" label="Source feeder (33kv)" />
       <CustomInput placeholder="Enter Feeder Name (11kv)" iconName="email-outline" label="Feeder Name (11kv)" />
       <CustomInput placeholder="Enter Transformer Name " iconName="email-outline" label="Transformer Name" />
       <CustomInput placeholder="Enter Service Base Tariff Band " iconName="email-outline" label="Service Base Tariff Band" />
       <CustomButton text="Submit" type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>

       </ScrollView>
        </View>
        </SafeAreaView>
    
    );
}

export default AccountSeperation;