import React from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import COLORS from '../../const/color';
import { ScrollView } from 'react-native-gesture-handler';
import CustomInput from '../../component/Custominput';
import Topbar from '../../component/Topbar';
import Toptitle from '../../component/TopTitle';
import CustomButton from '../../component/CustomButton/CustomButton';


const MeterCertification =()=> {
    return (
       <SafeAreaView style={{backgroundColor: COLORS.white, flex: 1}}>
        
        <Topbar />
        <Toptitle toptile={'METER CERTIFICATION'} subtitle={'Please enter customers account number to validate'}/>
       
        <View style={{paddingHorizontal: 20, flex: 1}}>
        
        <View>
        <CustomInput placeholder="Enter Meter Number" iconName="email-outline" label="Meter Number" />
        <CustomInput placeholder="Enter Meter SEAL" iconName="email-outline" label="Meter Seal" />

         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
           
        <View>
        <CustomInput placeholder="Enter Vendor Name " iconName="email-outline" label="Vendor Name " />
        <CustomInput placeholder="Enter Vendor Subcontractor Name" iconName="email-outline" label="Vendor Subcontractor Name" />

         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
       <ScrollView>
       <CustomInput placeholder="Enter Customer Account Number " iconName="email-outline" label="Customer Account Number" />
       <CustomInput placeholder="Enter Customer Address " iconName="email-outline" label="Customer Address" />
       <CustomInput placeholder="Enter Customer Phone Number " iconName="email-outline" label="Customer Phone Number " />
       <CustomInput placeholder="Enter Customer account Name " iconName="email-outline" label="Customer Account Name " />

              <CustomButton text="Submit" type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>

       </ScrollView>
        </View>
        </SafeAreaView>
    
    );
}

export default MeterCertification;