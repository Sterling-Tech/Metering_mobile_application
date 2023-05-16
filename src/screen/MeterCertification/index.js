import React from 'react';
import { View, SafeAreaView } from 'react-native';
import COLORS from '../../const/color';
import { ScrollView } from 'react-native-gesture-handler';
import CustomInput from '../../component/Custominput';
import Topbar from '../../component/Topbar';
import Toptitle from '../../component/TopTitle';
import CustomButton from '../../component/CustomButton/CustomButton';
import CustomImageIcon from '../../component/CustomImageIcon';


const MeterCertification =()=> {
    return (
       <SafeAreaView style={{backgroundColor: COLORS.white, flex: 1}}>
        
        <Topbar />
        <Toptitle toptile={'METER CERTIFICATION'} subtitle={'Please enter customers account number to validate'}/>
       
        <View style={{paddingHorizontal: 20, flex: 1}}>
        <View style={{flexDirection:"row"}} >
            <View style={{flex: 4}}>

            </View>
            <View style={{flexDirection:"row", flex: 2}}>
                <CustomImageIcon uri={{path:require('../../assets/images/M.png')}}/>
                <CustomImageIcon uri={{path:require('../../assets/images/A.png')}} otherstyles={{marginLeft:10}}/>
            </View>
        </View>
        <View>
        <CustomInput placeholder="Enter Meter Number" iconName="altimeter" label="Meter Number" validated={true} />
        <CustomInput placeholder="Enter Meter SEAL" iconName="seal" label="Meter Seal" />

         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
           
        <View>
        <CustomInput placeholder="Enter Vendor Name " iconName="ornament" label="Vendor Name " />
        <CustomInput placeholder="Enter Vendor Subcontractor Name" iconName="salesforce" label="Vendor Subcontractor Name" />

         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
       <ScrollView>
       <CustomInput placeholder="Enter Customer Account Number " iconName="shield-account" label="Customer Account Number" validated={false}/>
       <CustomInput placeholder="Enter Customer Address " iconName="map-marker" label="Customer Address" />
       <CustomInput placeholder="Enter Customer Phone Number " iconName="phone" label="Customer Phone Number " />
       <CustomInput placeholder="Enter Customer account Name " iconName="file-account" label="Customer Account Name " />

              <CustomButton text="Submit" type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>

       </ScrollView>
        </View>
        </SafeAreaView>
    
    );
}

export default MeterCertification;