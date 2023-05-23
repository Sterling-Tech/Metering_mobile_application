import React from 'react';
import { View, SafeAreaView, ActivityIndicator, Switch, StyleSheet, Text, ToastAndroid, Alert} from 'react-native';
import COLORS from '../../const/color';
import { ScrollView } from 'react-native-gesture-handler';
import CustomInput from '../../component/Custominput';
import Topbar from '../../component/Topbar';
import Toptitle from '../../component/TopTitle';
import CustomButton from '../../component/CustomButton/CustomButton';
import CustomImageIcon from '../../component/CustomImageIcon';
import { getaccountinfo,meterwhitelistingvalidate, metercapture,accountseperation } from '../../Apicalls';
import Geolocation from '@react-native-community/geolocation';
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {validateinputfaulsyvalue} from '../../services';
import moment from 'moment/moment';

const MeterCertification =()=> {
    var [metervalid, Setmetervalid] = React.useState('');
    var [accvalid, Setaccvalid] = React.useState('');
    var [loading, Setloading] = React.useState(false);
    var [isSeperation, setIsEnabled] = React.useState(false);
    const [ currentLongitude,setCurrentLongitude] = React.useState('...');
    const [ currentLatitude,setCurrentLatitude] = React.useState('...');
    const [subcontractorid, setsubcontractorid] = React.useState(null);
    const [data, setdata] = React.useState([]);
    const [isFocus, setIsFocus] = React.useState(false);

    const renderLabel = () => {
      if (subcontractorid || isFocus) {
        return (
          <Text style={[styles.label, isFocus && { color: COLORS.black }]}>
            Select Subcontractor
          </Text>
        );
      }
      return null;
    };
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    const [values, Setvalues] = React.useState({
        meter: "",
        error: "",
        vendor:"",
        acct:"",
        accttwo:"",
        custname:"",
        custaddress:"",
        customer_id:"",
        meterseal:"",
        phone:"",
        subvendor:""
    });
    const {
        meter,
        vendor,
        error,
        acct,
        custname,
        custaddress,
        customer_id,
        meterseal,
        phone,
        accttwo,
        subvendor
     
      } = values;

      //handle change input
      const handleChange = (val,name) => {
        Setvalues({ ...values, error: "", [name]: val });
        //reset meter valid
        Setmetervalid('');
        
      };
      const handleotherChange = (val,name) => {
        Setvalues({ ...values, error: "", [name]: val });
        
      };
      const handleChangeacc = (val,name) => {
        Setvalues({ ...values, error: "", [name]: val });
        //reset macct valid
        Setaccvalid('');
        
      };

    const validatecustomerwhitelist =  async () =>{
        try{
        //set loading
        Setloading(true);
        const response = await meterwhitelistingvalidate(`${meter}`);
        var array =[];
        var population =response.result.subvendors;
        let checkkeys = Object.keys(population);
        checkkeys.forEach((val)=>{
            array.push({label:`${population[val]}`, value:`${val}`})

        })
        
        setdata([]);
        setdata(array);
        
        //populate all fields
        Setvalues({ ...values, error: "", vendor: response.result.vendor });
        //set meter validate to true
        Setmetervalid(true);
        Setloading(false);
        
        }
        catch(e){
            Setloading(false);
            Setmetervalid(false);
            //set error
            ToastAndroid.showWithGravityAndOffset(
                e.message,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
        }
       

    }
    const searchcustomerbyacct =  async () =>{
        try{
        //set loading
        
        Setloading(true);
        var response = await getaccountinfo(`${acct}`);
         //if seperated call seperation endpoint and adjust the 
         if(isSeperation){
            const accountseperations = await accountseperation(response.result.customer_id);
            //reassigned acccount number to the seperated account number
            response.result.acc_no=accountseperations.result.seperated_acc;

        }
        //populate all fields
        Setvalues({ ...values, error: "",accttwo:response.result.acc_no,acct:response.result.acc_no,phone:response.result.phone,customer_id:response.result.customer_id, custname: response.result.name, custaddress: response.result.street });
        
        //set meter validate to true
        Setaccvalid(true);
        Setloading(false);
        
        }
        catch(e){
            Setloading(false);
            Setaccvalid(false);
            ToastAndroid.showWithGravityAndOffset(
                e.message,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            
            //set error
        }
       

    }
    const capturemeter = async () =>{
        try{
            Setloading(true);
            Geolocation.getCurrentPosition(
                (position) => {
                    const currentLongitudes = JSON.stringify(position.coords.longitude);
                    const currentLatitudes = JSON.stringify(position.coords.latitude);
                    setCurrentLongitude(currentLongitudes);
                     setCurrentLatitude(currentLatitudes);
                },
                (error) => {
                    throw new Error(error.message)
                },
              );
          
           //validate input all
           var input ={
            is_acc_seperated: isSeperation,
            meter_id: meter,
            customer_id: customer_id,
            meter_seal_number: meterseal,
            latitude: currentLatitude,
            longitude: currentLongitude,
            installation_time: moment(new Date()).format('yyyy-MM-DD hh:mm:ss' ),
            subcontractor_id: subcontractorid,
            sep_customer_acc: subcontractorid,
            sep_customer_name: custname,
            customer_phone: phone
        };
           validateinputfaulsyvalue(input);
          // const parameter =JSON.stringify({params:input})
            const response =await metercapture(input);
            Setloading(false);
        Alert.alert('Success','Meter certification was successfully done, Customer can now vend',[
            {
                text: "OK",
                onPress: () =>{ 
                 Setvalues({ ...values,  
                 meter: "",
                error: "",
                vendor:"",
                acct:"",
                accttwo:"",
                custname:"",
                custaddress:"",
                customer_id:"",
                meterseal:"",
                phone:"",
                subvendor:""
             });
             Setaccvalid('');
             Setmetervalid('');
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

        }

    }

    return (
       <SafeAreaView style={{backgroundColor: COLORS.white, flex: 1}}>
        
        <Topbar />
        <Toptitle toptile={'METER CERTIFICATION'} subtitle={'Please enter customers account number to validate'}/>
       
        <View style={{paddingHorizontal: 20, flex: 1}}>
        <View style={{flexDirection:"row"}} >
            <View style={{flex: 5}}>

            </View>
            <View style={{flexDirection:"row", flex: 6}}>
                <ActivityIndicator animating={loading} color={COLORS.projectblack} size="large"/>
                <Switch  trackColor={{false: COLORS.projectblack, true: COLORS.blue}}
        thumbColor={isSeperation ? COLORS.blue : COLORS.projectblack}
        ios_backgroundColor="#3e3e3e" onChange={toggleSwitch} value={isSeperation}/>
                <CustomImageIcon onPress={validatecustomerwhitelist} uri={{path:require('../../assets/images/M.png')}}/>
                <CustomImageIcon onPress={searchcustomerbyacct} uri={{path:require('../../assets/images/A.png')}} otherstyles={{marginLeft:10}}/>
            </View>
        </View>
        <ScrollView>
        <CustomInput placeholder="Enter Meter Number" value={meter} iconName="altimeter" label="Meter Number"  changetext={(text)=>handleChange(text,"meter")}  validated={metervalid} />
        <CustomInput  placeholder="Enter Meter SEAL" value={meterseal} changetext={(text)=>handleotherChange(text,"meterseal")} iconName="seal" label="Meter Seal"  />

         
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
           
        
        <CustomInput editable={false} placeholder="Enter Vendor Name"  iconName="ornament" value={vendor} label="Vendor Name " />
        <CustomInput placeholder="Enter Account Number" editable={false} value={accttwo} iconName="salesforce" label="Customer Account Number" />

        <View style={styles.container}>
        {renderLabel()}
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={data}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Select item' : '...'}
          searchPlaceholder="Search..."
          value={subcontractorid}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setsubcontractorid(item.value);
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={styles.icon}
              color={isFocus ? 'blue' : 'black'}
              name="team"
              size={20}
            />
          )}
        />
      </View>
         <View style={{borderTopWidth:1,borderTopColor:'#ccc', marginVertical: 10}}></View>
       
       <CustomInput placeholder="Enter Customer Account Number " value={acct} iconName="shield-account" label="Customer Account Number" changetext={(text)=>handleChangeacc(text,"acct")}  validated={accvalid}/>
       <CustomInput placeholder="Enter Customer Address" editable={false} value={custaddress} iconName="map-marker" label="Customer Address" />
       <CustomInput placeholder="Enter Customer Phone Number " value={phone} editable={false} iconName="phone" label="Customer Phone Number " />
       <CustomInput placeholder="Enter Customer account Name" editable={false} value={custname} iconName="file-account" label="Customer Account Name " />

              <CustomButton text="Submit" onPress={capturemeter} type='PRIMARY' bgColor={COLORS.projectblack} fgColor={COLORS.white}/>

       </ScrollView>
        </View>
        </SafeAreaView>
    
    );
}

export default MeterCertification;
const styles = StyleSheet.create({
    container: {
      backgroundColor: 'white',
     
    },
    dropdown: {
      height: 50,
      borderColor: 'gray',
      borderWidth: 0.5,
      borderRadius: 8,
      paddingHorizontal: 8,
    },
    icon: {
      marginRight: 5,
    },
    label: {
      position: 'absolute',
      backgroundColor: 'white',
      left: 22,
      top: 8,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
    },
    placeholderStyle: {
      fontSize: 16,
    },
    selectedTextStyle: {
      fontSize: 16,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 16,
    },
  });