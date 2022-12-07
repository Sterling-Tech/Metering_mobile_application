import axios from 'axios';
import React, {createContext, useEffect, useState} from 'react';
import { StyleSheet, Text, TouchableOpacity, View,Image,StatusBar } from "react-native";
import {Card} from "react-native-shadow-cards";
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import {AuthContext} from '../constants/AuthContext'
import {ApiManager} from '../../component/Auth/url';
import Spinner from 'react-native-loading-spinner-overlay';
import * as Animatable from 'react-native-animatable';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Customerselect = ({navigation,route}) => {
//   const {userInfo, userInfos, splashLoading} = useContext(AuthContext);
  const [value, setValue] = useState(null);
  const [valueb, setValueb] = useState(null);
  const [valuec, setValuec] = useState(null);
  const [valued, setValued] = useState(null);
  const [valuee, setValuee] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [userInfo,setUserInfo] = useState([])
  const [feedInfo,setFeedInfo] = useState([])
  const [transInfo,setTransInfo] = useState([])
  const [custormerInfo,setCustormerInfo] = useState([])
  const [larInfo,setLarInfo] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const [flexDirection, setflexDirection] = useState("column");
  const [token, setToken] = useState();
  

  const data = userInfo;
  const datab = feedInfo;
  const datac = transInfo;
  const datad = custormerInfo;
  const datae = larInfo;

  // console.log(datac)
  // const datad = custormerInfo;
  // const renderLabel = () => {
  //   if (value || isFocus) {
  //     return ( isFocus && {datab});
  //   }
  //   return null;
  // };
  
const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('userInfo')
    setToken(jsonValue)
  } catch(e) {
    // error reading value
  }
}


  const BU = async (navigation) => {
    setIsLoading(true);
    await axios
      .get(`${ApiManager}/get-all-districts`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
        },     
      })
      .then(res => {
        let userInfo = res.data;
        
        const array = []
        userInfo.data?.map((n) => 
          {array.push({ label: `${n.name}`, value: `${n.id}`}) }
        );
        // console.log('this io ',array);
        setUserInfo(array)
        
        // { label: `${n.name}`, value: `${n.id}`}
        // AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
        setIsLoading(false);
        // navigation.navigate("Customerselect")
      })
      .catch(e => {
        console.log(`login error ${e}`);
        setIsLoading(false);
      });
  };
  const Feeder = () => {
    setIsLoading(true);
    axios
      .get(`${ApiManager}/get-all-feeders-by-districts/?districtId=${value}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
        },     
      })
      .then(res => {
        let feedInfo = res.data;
        // console.log('this io ',feedInfo);
        const array = []
        feedInfo.data?.map((n) => 
          {array.push({ label: `${n.name}`, value: `${n.id}`}) }
        );
        // console.log('this io ',array);
        setFeedInfo(array)
        
        // { label: `${n.name}`, value: `${n.id}`}
        // AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
        setIsLoading(false);
        // navigation.navigate("Customerselect")
      })
      .catch(e => {
        console.log(`login error ${e}`);
        setIsLoading(false);
      });
  };
  const  Transformer = async() => {
    setIsLoading(true);
    await axios
      .get(`${ApiManager}/get-feeder-transformer/?feederId=${valueb}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
        },     
      })
      .then(res => {
        let transInfo = res.data;
        // console.log('this io ',transInfo);
        const array = []
        transInfo.data?.map((n) => 
          {array.push({ label: `${n.name}`, value: `${n.id}`}) }
        );
        // console.log('this io ',array);
        setTransInfo(array)
        // AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
        setIsLoading(false);
        // navigation.navigate("Customerselect")
      })
      .catch(e => {
        console.log(`login error ${e}`);
        setIsLoading(false);
      });
  };
  const Custormer = () => {
    setIsLoading(true);
    axios
      .get(`${ApiManager}/get-customers-for-feeder-transformer/?transformerId=${valuec}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
        },     
      })
      .then(res => {
        let custormerInfo = res.data;
        // console.log('this io ',custormerInfo);
        const array = []
        custormerInfo.data?.map((n) => 
          {array.push({ label: `${n.name}`, value: `${n.acc_no}`})}
        );
        // console.log('this io ',array);
        setCustormerInfo(array)
        // AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
        setIsLoading(false);
        // navigation.navigate("Customerselect")
      })
      .catch(e => {
        console.log(`login error ${e}`);
        setIsLoading(false);
      });
  };
  const Lar = () => {
    setIsLoading(true);
    axios
      .get(`${ApiManager}/get-customers-lar/?acc_no=${valued}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI'
        },     
      })
      .then(res => {
        let larInfo = res.data;
        // console.log('this io ',larInfo);
        const array = []
        larInfo.data?.map((n) => 
          {array.push({ label: `${n.e_year}`, value: `${n.lar}`})}
        );
        // console.log('this io ',array);
        setLarInfo(array)
        // AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
        setIsLoading(false);
        // navigation.navigate("Customerselect")
      })
      .catch(e => {
        console.log(`login error ${e}`);
        setIsLoading(false);
      });
  };
  useEffect(() => {
      BU();
      Feeder();
      Transformer();
      Custormer();
      Lar();
      getData();
  }, [value,valueb,valuec,valued]);

  return (
      <View style={{backgroundColor:"#007ec7", height:"30%"}}>
        <StatusBar barStyle="dark-content" height="4px" color="#fff" backgroundColor="#fff" />
        <Spinner visible={isLoading} />
        <View>
        <View style={{justifyContent:"center",alignItems:"center",marginBottom:25}}>
        {/* <Image style={{width:90,height:90,borderRadius:60,marginTop:30}} source={require('../../assets/images/icon.png')} /> */}
        <Text style={{width:90,height:85,borderRadius:60,marginTop:0}}></Text>
        
        </View>
        <View style={{borderRadius:10,backgroundColor:"#fff",margin:15}} >
       

        <View>
          <View style={{height:"110%"}}>
          <View style={{alignItems:'center',justifyContent:'center',}}>
            {/* <Image style={{height:40}} source={require('../../assets/images/avatar.png')} /> */}
          
            
            </View>
          <Card style={{margin:5,marginRight:-10,padding: 2,height:"110%"}}>
          <Text style={[styles.labels,{color:"#000",marginTop:10,marginBottom:15,fontWeight:"bold",lineHeight:100}]}>p</Text>
            
          <View style={styles.container}>
        <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36 }]}>
           BU Select
          </Text>
        <Dropdown
          style={[styles.dropdown, isFocus && {color: '#000', borderColor: '#007ec7'}]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={data}
          baseColor="rgba(255, 255, 255, 1)" //for initial text color
          search
          value={value}
          maxHeight={300}
          textColor="#000"
          itemTextStyle={styles.TextStyle}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Select Bu' : '...'}
          searchPlaceholder="Search..."
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onValueChange={() => {
            Feeder();
          }}
          onChange={item => {
            setValue(item.value);
            Feeder();
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={[styles.icon,{backgroundColor:"#007ec7",borderRadius:6,padding:5}]}
              color={isFocus ? 'black' : '#fff'}
              background={"#007ec7"}
              name="book"
              size={15}
            />
          )}
        />
      </View>
      <View style={styles.container}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36 }]}>
          Select Feeder
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        itemTextStyle={styles.TextStyle}
        data={datab}
        search
        value={valueb}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Feeder' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onValueChange={() => {
          Transformer();
        }}
        onChange={item => {
          setValueb(item.value);
          Transformer();
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",borderRadius:6,padding:5}]}
            color={isFocus ? 'black' : '#fff'}
            background={"#007ec7"}
            name="book"
            size={15}
          />
        )}
      />
      </View>
            <View style={styles.container}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36 }]}>
          Select Transformer
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        itemTextStyle={styles.TextStyle}
        data={datac}
        search
        value={valuec}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Transformer' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onValueChange={() => {
          Custormer();
        }}
        onChange={item => {
          setValuec(item.value);
          Custormer();
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",borderRadius:6,padding:5}]}
            color={isFocus ? 'black' : '#fff'}
            background={"#007ec7"}
            name="mail"
            size={15}
          />
        )}
      />
    </View>

    <View style={styles.container}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36 }]}>
          List of Customer
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        itemTextStyle={styles.TextStyle}
        data={datad}
        search
        value={valued}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Customer' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onValueChange={() => {
          Lar();
        }}
        onChange={item => {
          setValued(item.value);
          Lar();
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",borderRadius:6,padding:5}]}
            color={isFocus ? 'black' : '#fff'}
            background={"#007ec7"}
            name="mail"
            size={15}
          />
        )}
      />
    </View>

    <View style={styles.container}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36 }]}>
          Select Account
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        itemTextStyle={styles.TextStyle}
        data={datae}
        search
        value={valuee}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Feeder' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValuee(item.value);
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",borderRadius:6,padding:5}]}
            color={isFocus ? 'black' : '#fff'}
            background={"#007ec7"}
            name="book"
            size={15}
          />
        )}
      />
      </View>
          
          

                {/* <TouchableOpacity onPress={()=>navigation.navigate("Meter")} style={[styles.social_btn,{backgroundColor:"#fff",width:340,marginBottom:25,borderColor:'#007ec7'}]} >     
                  <Text style={{width:'80%',marginLeft: 40,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#000",fontWeight:"bold"}} >Sign in to Account  </Text>
                </TouchableOpacity> */}
              {/* onPress={() => {account(`${userInfo.token}`, acc_no, navigation);}} */}
                <TouchableOpacity  onPress={()=>navigation.navigate("Capture", {lar: larInfo, acc: custormerInfo})} >
                    <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"} style={[styles.social_btn,{backgroundColor:"#007ec7",width:310,marginBottom:0,marginTop:18,borderColor:'#007ec7'}]} >
                      <Text style={{width:'80%',marginLeft: 40,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Confirm Details </Text>
                    </Animatable.View>
                </TouchableOpacity>
          </Card>
            
            </View>
        </View>
      </View>
      </View>
      </View>
  );
}
export default Customerselect;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 17,
    
  },
  dropdown: {
    color:"#000",
    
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
    color:"#000"
  },
  selectedTextStyle: {
    fontSize: 16,
    color:"#000",
  },
  TextStyle: {
    fontSize: 16,
    color:"#000",
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color:"#000",
  },
  box: {
    width: 50,
    height: 50,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  social_btn:{
      height:47,
      width:'100%',
      borderWidth:1,
      borderRadius:13,
      borderColor:'#fff',
      backgroundColor:"#fff",
      flexDirection:'row',
      alignItems:'center',
      marginLeft: 20,
      marginBottom:20
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: "oldlace",
    alignSelf: "flex-start",
    marginHorizontal: "1%",
    marginBottom: 6,
    minWidth: "48%",
    textAlign: "center",
  },
  selected: {
    backgroundColor: "coral",
    borderWidth: 0,
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: "coral",
  },
  selectedLabel: {
    color: "white",
  },
  labels: {
    textAlign: "center",
    marginBottom: 10,
    fontSize: 24,
    
  },
});
