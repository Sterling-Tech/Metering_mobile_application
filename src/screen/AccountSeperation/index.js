import React from 'react';
import { View, Text, SafeAreaView, StatusBar, ActivityIndicator, Alert, ToastAndroid } from 'react-native';
import COLORS from '../../const/color';
import { ScrollView } from 'react-native-gesture-handler';
import CustomInput from '../../component/Custominput';
import Topbar from '../../component/Topbar';
import Toptitle from '../../component/TopTitle';
import CustomButton from '../../component/CustomButton/CustomButton';
import { getaccountinfo,accountseperation } from '../../Apicalls';




const AccountSeperation =()=> {
    var [accvalid, Setaccvalid] = React.useState('');
    var [loading, Setloading] = React.useState(false);
    const [values, Setvalues] = React.useState({
        feedername: "",
        error: "",
        sourcefeeder:"",
        acct:"",
        custname:"",
        custaddress:"",
        tariff:"",
        transformer:"",
        customer_id:""
    });
  

    const {
        feedername,
        error,
        sourcefeeder,
        acct,
        custname,
        custaddress,
        tariff,
        transformer,
        customer_id
     
      } = values;
      const handleChange = (val,name) => {
        Setvalues({ ...values, error: "", [name]: val });
        console.log('acctss', acct);
        //reset account valid
        Setaccvalid('');
        
      };
    const seperateaccount = async () =>{
        try{
        //validate customer id
        if(!customer_id){
            throw new Error('Customer ID cannot be empty');

        }
        Setloading(true);
          
        const response = await accountseperation(customer_id);
        Setloading(false);
        Alert.alert('Success','Account Seperation was successful for ' + response.result.seperated_acc,[
            {
                text: "OK",
                onPress: () =>{ 
                 Setvalues({ ...values, error: "",  feedername: "",
                error: "",
                sourcefeeder:"",
                acct:"",
                custname:"",
                custaddress:"",
                tariff:"",
                transformer:"",
                customer_id:""
             });
             Setaccvalid('')
            }
            }
        ])
        }
        catch(e){
            Setloading(false);
            ToastAndroid.showWithGravityAndOffset(
                e.message,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            
            //toast to bring error
        }

    } 
    const searchcustomerbyacct =  async () =>{
        try{
        //set loading
        Setloading(true);
        console.log('acct', acct);
        const response = await getaccountinfo(`${acct}`);
        console.log('res',response);
        //populate all fields
        Setvalues({ ...values, error: "",customer_id:response.result.customer_id,tariff:response.result.new_tarrif, sourcefeeder:response.result.feeder33, feedername:response.result.feeder, custname: response.result.name,transformer:response.result.transformer, custaddress: response.result.street });
        //set meter validate to true
        Setaccvalid(true);
        Setloading(false);
        
        }
        catch(e){
            Setloading(false);
            Setaccvalid(false);
            //set error
        }
       

    }
    return (
       <SafeAreaView style={{backgroundColor: COLORS.white, flex: 1}}>
        
        <Topbar />
        <Toptitle toptile={'ACCOUNT SEPERATION'} subtitle={'Please enter customers account number to validate'}/>
       
        <View style={{paddingHorizontal: 20, flex: 1}}>
        <View style={{flexDirection:"row"}} >
            <View style={{flex: 8}}>

            </View>
            <View style={{flexDirection:"row", flex: 1}}>
                <ActivityIndicator animating={loading} color={COLORS.projectblack} size="large"/>
                </View>
        </View>
        
        <View>
        <CustomInput changetext={(text)=>handleChange(text,"acct")} value={acct} placeholder="Enter Customer Account" validated={accvalid} iconName="shield-account" label="Account Number" />
        <CustomButton onPress={searchcustomerbyacct} text="Validate Account" type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>
         </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
       <ScrollView >
       <CustomInput editable={false} value={custname} placeholder="Enter Customer Name " iconName="file-account" label="Customer Name" />
       <CustomInput editable={false} value={custaddress} placeholder="Enter Customer Address " iconName="map-marker" label="Customer Address" />
       <CustomInput editable={false} value={sourcefeeder} placeholder="Enter Source feeder (33kv)" iconName="traffic-light-outline" label="Source feeder (33kv)" />
       <CustomInput editable={false} value={feedername} placeholder="Enter Feeder Name (11kv)" iconName="string-lights" label="Feeder Name (11kv)" />
       <CustomInput editable={false} value={transformer} placeholder="Enter Transformer Name " iconName="lighthouse" label="Transformer Name" />
       <CustomInput editable={false} value={tariff} placeholder="Enter Service Base Tariff Band " iconName="spotlight-beam" label="Service Base Tariff Band" />
       <CustomButton text="Submit" onPress={seperateaccount} type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>

       </ScrollView>
        </View>
        </SafeAreaView>
    
    );
}

export default AccountSeperation;