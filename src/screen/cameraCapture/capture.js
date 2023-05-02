import React, {useContext, useCallback,useEffect, useRef, useState} from "react";
import { StyleSheet, Text, TouchableOpacity, View,Image,StatusBar, ScrollView,TextInput, ImageBackground,Modal, Alert, Platform } from "react-native";
import {Card} from "react-native-shadow-cards";
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import BottomSheet from '@gorhom/bottom-sheet';
import { BottomSheetView } from "@gorhom/bottom-sheet";
import ImagePicker from 'react-native-image-crop-picker';
// import {AuthContext} from '../../component/Auth/ApiConsum'
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';
import ActionSheet from "react-native-actions-sheet";
import axios from 'axios';
import {ApiManager} from '../../component/Auth/url';
import { actionSheetEventManager } from "react-native-actions-sheet/dist/src/eventmanager";
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNPrint from 'react-native-print';
import { receipthtml } from '../webview/receipt';
import {AES} from 'react-native-crypto-js';
import CryptoJS from 'react-native-crypto-js';
import {storeObject} from '../../storage/local.storage'
import {getData} from '../../storage/local.storage'
import { useNavigation } from '@react-navigation/native';
// import SQLite from 'react-native-sqlite-storage';
import {openDatabase} from 'react-native-sqlite-storage';

// const db = SQLite.openDatabase(
//   {
//       name: 'MainDB',
//       location: 'default',
//   },
//   () => { },
//   error => { console.log(error) }
// );
const db = openDatabase(
  {
    name: 'MainDB',
  });
const Capture = ({navigation, route}) => {
  const navigations = useNavigation();
  const account = route.params['acc']
  const token = route.params['tokens']
  
  // const account = []
  // return route.params['acc']?map(p => 
  //   {account.push({label: `${p.value}`, value: `${n.value}`})}
  // );



  // console.log(account)
  // const {userInfo} = useContext(AuthContext);
  const [valuea, setValuea] = useState(null);
  const [valueb, setValueb] = useState(null);
  const [valuec, setValuec] = useState({});
  const [isFocus, setIsFocus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [larInfo,setLarInfo] = useState([])

  const [complianceModal, setComplianceModal] = useState(false);
  const [selected, setSelected] = useState('')
  const [isvisible, setIsvisible] = useState(false)
  const [isshown, setIsshown] = useState(true)
  const [isOpen, setIsOpen] = useState(true);
  // const [token, setToken] = useState('');
  const [image, setImage] = useState();
  const [images, setImages] = useState('https://images.assetsdelivery.com/compings_v2/doublerdesign/doublerdesign2001/doublerdesign200101434.jpg');
// const {isLoading, account} = useContext(AuthContext);

  const [flexDirection, setflexDirection] = useState("column");
  const data = [
    { label: 'reconnection cost', value: '1' },
    { label: 'reconnection fee', value: '2' },
    { label: 'revenue loss', value: '3' },
    { label: 'administrative', value: '4' },
  ];
  const datab = [
    { label: 'reconnection cost', value: '1' },
    { label: 'reconnection fee', value: '2' },
    { label: 'revenue loss', value: '3' },
    { label: 'administrative', value: '4' },
  ];
  const datac = [
    { label: 'Cash', value: '1' },
    { label: 'Direct payment', value: '2' },
  ];
// const renderLabel = () => {
//   if (value || isFocus) {
//     return (
//       <Text style={[styles.label, isFocus && { color: 'blue' }]}>
//         Dropdown label
//       </Text>
//     );
//   }
//   return null;
// };

const takephotofromcamera = () =>{
  
  ImagePicker.openCamera({
    width: 300,
    height: 400,
    cropping: true,
    includeBase64: true
  }).then(image => {
    setImages(image.path);
    setImage(image.data);

  });

}
const choosephotofromlibry = () =>{
  ImagePicker.openPicker({
    width: 300,
    height: 400,
    cropping: true,
    includeBase64: true
  }).then(image => {
    setImages(image.path);
    setImage(image.data);
    // encodeImageFileAsURL(image.path)

  });
}
// function encodeImageFileAsURL(filesSelected) {
//   let fileToLoad;
//   if (filesSelected.length > 0) {
//       fileToLoad = filesSelected[0];
//   } else {
//       fileToLoad = filesSelected;
//   }
//   const fileReader = new FileReader();

//   fileReader.onload = function (fileLoadedEvent) {
//       var srcData = fileLoadedEvent.target.result; // <--- data: base64
//       setImage(srcData);
//       console.log(srcData)
//   }
//   fileReader.readAsDataURL(fileToLoad);
// }


let actionSheet = useRef();
let optionArray = ['option 1','option 2',' option 3','option 4', 'Cancel'];

// const handleSnapPrees = () => {
//   actionSheet.current?.show();
// }


// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InRlc3RhZG1pbiIsImlhdCI6MTY0ODY0MDMzMH0.lalmlLLMNbCV99IGi6Nb7Lmoleu1WVEPsoiID2ZV3JI"
const config = {
  headers: {Authorization: `Bearer ${token}`}
};

const bodyParameter = {
  par:valueb,
  acc_no:account,
  image:image,
};
const Lar = () => {
  setIsLoading(true);
  axios
    .get(`${ApiManager}/get-customers-lar/?acc_no=${account}`, {
      headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer '+token
      },     
    })
    .then(res => {
      let larInfo = res.data;
      console.log('this io ooooooooooooooooooooooooooooooooooo',res);
      const array = []
      larInfo.data?.map((n) => 
        {array.push({ label: `${n.lar}`, value: `${n.lar}`})}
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
const select_printer = async ()  => {
  const selectedPrinter = await RNPrint.selectPrinter({ x: 100, y: 100 })
  setSelected({ selectedPrinter })
};
const print_pdf = async () => {
  // console.log("this the values here",valuec)
  const results = await RNHTMLtoPDF.convert({
    html: receipthtml(valuec),
    fileName: 'test',
    base64: true,
  })
  await RNPrint.print({ filePath: results.filePath })
};

const trigger = (valuec) => {
  if(Platform.OS === 'ios'){

  }else{
    print_pdf()
  }
};

const Sendinglar = () => {
  setIsLoading(true);
  axios
    .post(`${ApiManager}/post-customers-info`,bodyParameter,config)
    .then(async res => {
      if (res.status == 200){
        const response = res.data
        if (response.status == true){
          let valuec = response.data;
          // console.log("this the returned response",valuec)
          setValuec(valuec);
          // AsyncStorage.setItem('valuec', JSON.stringify(valuec));
          setIsvisible(true)
        } else{
            let value = await storeObject("itemKey", {bodyParameter: bodyParameter});
            alert("please check your network something wen't wrong")
            setIsshown(true)
          // console.log("this the result return",value)
        }
      } else{

      }
      setIsLoading(false);
    })
    .catch(e => {
      if (e.response) {
        alert(e.response.data.message)
        // console.log(e.response.data);
        // console.log(e.response.status);
        // console.log(e.response.headers);
        
      }
      setIsLoading(false);
    });
};

const handleSnapPrees = () => {
  Alert.alert(
    "",
    "",
    [
      {
        text: "Cancel",
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel"
      },
      {
        text: "Select From Gallery",
        onPress: () => choosephotofromlibry()
      },
      {
        text: "Take A Screen Shoot",
        onPress: () => takephotofromcamera()
      }
    ]
  );
}
// const getDatas = async () => {
//   try {
//     const jsonValue = await AsyncStorage.getItem('userIn')
//     setToken(jsonValue)
//   } catch(e) {
//     // error reading value
//   }
// }
// console.log("this the tokens",token)

const createTable = () => {
  db.transaction(txn => {
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS Billing_details (id INTEGER PRIMARY KEY AUTOINCREMENT, Image VARCHAR(1000), Account INTEGER, Par INTEGER)`,
        [],
        (sqlTxn : SQLTransaction, res:SQLResultSet) => {
          console.log("TABLE HAS BEEN CREATED SUCCEFULLY")
        },
        error => {
          console.log("ERROR ON CREATING TABELE" + error.message)
        },
      );
  });
};

// const createTable = () => {
//   db.transaction((tx) => {
//       tx.executeSql(
//           "CREATE TABLE IF NOT EXISTS "
//           + "Billing_details "
//           + "(ID INTEGER PRIMARY KEY AUTOINCREMENT, Image VARCHAR(1000), Account INTEGER, Par INTEGER);"
//       );
//   });
// }
const getData = () => {
  try {
      // AsyncStorage.getItem('UserData')
      //     .then(value => {
      //         if (value != null) {
      //             navigation.navigate('Bills');
      //         }
      //     })
      db.transaction((tx) => {
          tx.executeSql(
              "SELECT Account, Image, Par FROM Billing_details",
              [],
              (tx, results) => {
                  var len = results.rows.length;
                  if (len > 0) {
                      navigation.navigate('Bills');
                  }
              }
          )
      })
  } catch (error) {
      console.log(error);
  }
}
// const setData = async () => {
//   if (account.length == 0 || valueb.length == 0 || image.length == 0) {
//       Alert.alert('Warning!', 'Please write your data.')
//   } else {
//       try {
//           // var user = {
//           //     Name: name,
//           //     Age: age
//           // }
//           // await AsyncStorage.setItem('UserData', JSON.stringify(user));
//         await db.transaction(async (tx) => {
//               // await tx.executeSql(
//               //     "INSERT INTO Users (Name, Age) VALUES ('" + name + "'," + age + ")"
//               // );
//           await tx.executeSql(
//             "INSERT INTO Billing_details (Account, Image, Par) VALUES (?,?)",
//             [account, image, valueb]
//           );
//         })
//         navigation.navigate('Bills');
//       } catch (error) {
//         alert(error)
//         console.log(error);
//       }
//   }
// }
const setData = () => {
  if (!account || !valueb || !image) {
    alert('Warning! Please write your data.');
    return false;
  }
  db.transaction(txn => {
    txn.executeSql(
      `INSERT INTO Billing_details (Account, Image, Par) VALUES (?,?,?)`,
      [account, image, valueb],
      (sqlTxn : SQLTransaction, res:SQLResultSet) => {
        console.log(`${account},${image},${valueb},added successfully`)
      },
      alert('data successfully uploaded'),
      error => {
        console.log("error on adding category category" + error.message);
      },
    );
  });
};
const imageback = { uri: "https://us.123rf.com/450wm/majcot/majcot1804/majcot180400037/majcot180400037.jpg?ver=6" };
useEffect(() => {
  Lar();
  createTable();
  // getData()
}, []);
return (
  <ImageBackground source={imageback} resizeMode="cover" style={{height:"50%", padding: 9,flex:1,justifyContent:"center"}}>
    
      <StatusBar barStyle="dark-content" height="4px" color="#fff" backgroundColor="#fff" />
      <Spinner visible={isLoading} />
      <Text style={[styles.labels,{color:"#fff",marginTop:1,marginBottom:-20,fontWeight:"bold"}]}>APLE POWER</Text>
      <Modal
        style={{paddingTop:50}}
        animationType='slide'
        transparent={true}
        visible={complianceModal}>


<View style={{height:"73%",marginLeft:1, justifyContent:"center",paddingTop:272}}>
        <Card style={{paddingTop: 110, paddingLeft:-19,height:"239%"}}>
        <Text style={[styles.labels,{color:"green",fontWeight:"bold", fontSize:16,marginTop:-29,marginBottom:60}]}>Please Click the submit Details if you hard issues submiting</Text>

      {/* <View style={styles.container}>
        <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36,fontWeight:"bold" }]}>
          Account Number
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && {color: '#000', borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        selectTextOnFocus={false}
        baseColor="rgba(255, 255, 255, 1)" //for initial text color
        search
        value={account}
        maxHeight={300}
        textColor="#000"
        itemTextStyle={styles.TextStyle}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Account' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValuea(item.value);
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
    </View> */}
    <View style={[styles.container,{marginTop:-20}]}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36,fontWeight:"bold" }]}>
      Account Number
        </Text>
        <TextInput
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        value={account}
        onChangeText={text => setValuea(text)}
        selectTextOnFocus={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValuea(item.value);
          setIsFocus(false);
        }}
      />
      <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",marginTop:-43,
            marginLeft:14,textAlign:"center", borderRadius:8,padding:6,width:30}]}
            color={isFocus ? '#fff' : '#fff'}
            background={"#007ec7"}
            name="user"
            size={15}
          />
    </View>

    <View style={[styles.container,{marginTop:30}]}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:35,marginTop:-4 ,fontWeight:"bold"}]}>
          Your Entered PAR
        </Text>
        
      <TextInput
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        value={valueb}
        selectTextOnFocus={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChangeText={text => setValueb(text)} 
        onChange={item => {
          setValueb(item.value);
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


      <View style={[styles.container,{marginTop:30}]}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:35,marginTop:-4 ,fontWeight:"bold"}]}>
          Your Entered Lar:
    
          {larInfo?.map((n) =>
          n.value
        )} 
        </Text>
        
      {/* <TextInput
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        value={larInfo?.map((n) =>
          n.value
        )} 
        selectTextOnFocus={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(false)}
        onBlur={() => setIsFocus(false)}
        onChangeText={text => setValueb(text)} 
        onChange={item => {
          setValueb(item.value);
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
      /> */}
      </View>
        

              {/* <TouchableOpacity onPress={()=>navigation.navigate("Meter")} style={[styles.social_btn,{backgroundColor:"#fff",width:340,marginBottom:25,borderColor:'#007ec7'}]} >     
                <Text style={{width:'80%',marginLeft: 40,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#000",fontWeight:"bold"}} >Sign in to Account  </Text>
              </TouchableOpacity> */}
            
            <TouchableOpacity onPress={() => setData()} >
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:310,marginBottom:0,marginTop:30,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Submit Details </Text>
              </Animatable.View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigations.navigate("Bills")} >
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:310,marginBottom:0,marginTop:30,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Show All Bills </Text>
              </Animatable.View>
              </TouchableOpacity>

              
              <TouchableOpacity onPress={() => setComplianceModal(false)}>
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#fff",width:310,marginBottom:0,marginTop:20,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Cancel Page </Text>
              </Animatable.View>
              </TouchableOpacity>
        </Card>
        
          </View> 


        </Modal>



      <Text style={{color:"#000",left:"34%",marginTop:9}}></Text>
      <View style={[styles.row,{marginTop:2}]}>
  
          <Card
            style={[
              styles.button,
              {height:250, padding: 90,borderWidth:1,
                  borderStyle: 'dotted',
                  // borderColor:'#000',
                  borderTopColor:'white',borderRadius: 7, left:7, backgroundColor:"#007ec7",justifyContent:"center",alignItems:"center"}
            ]}>
          <View
              style={
                
                {color:"#000",fontSize:20,}
              }
            >
          <TouchableOpacity onPress={handleSnapPrees}>
            <View>
              <Animatable.Image animation={"pulse"} easing="ease-in-out" iterationCount={"infinite"}
                  source={{ uri: images }}
                  style={{
                    height: 240,
                    width: 360,
                    position: 'relative', 
                    top: 23,
                    left: 0,
                    borderRadius:9
                  }}
                >
 
            </Animatable.Image>
            </View>
            </TouchableOpacity>
            </View>
            <Text
              style={[
                styles.buttonLabel,
                {color:"#FFF",marginTop:30,fontWeight:"bold"}
              ]}
            >
            METER CAPTURING
            </Text>
          </Card>
      </View>

      <View style={[styles.row,{marginTop:2}]}>
        <Card
        
              style={[
                styles.button,
                {height:110,width:50,padding: 10, margin: 10,backgroundColor:"#fff",justifyContent:"center",alignItems:"center",borderRadius:5}
              ]}>
              <Text
                style={[
                  styles.buttonLabel,
                  {color:"#007ec7",fontSize:20}
                ]}
              >
            {valueb}
              </Text>
              <Text
                style={[
                  styles.buttonLabel,
                  {color:"#000",marginTop:3,fontWeight:"bold"}
                ]}
              >
              PAR
              </Text>
            </Card>
            <Card
              style={[
                styles.button,
                {height:110,width:50,padding: 10, margin: 10, backgroundColor:"#fff",justifyContent:"center",alignItems:"center"}
              ]}>
            <Text
                style={[
                  styles.buttonLabel,
                  {color:"#007ec7",fontSize:20}
                ]}
              >
              {larInfo?.map((n) =>
                n.value
              )}        
          </Text>
              <Text
                style={[
                  styles.buttonLabel,
                  {color:"#000",marginTop:3,fontWeight:"bold"}
                ]}
              >
              LAR
              </Text>
            </Card>
        </View>



      <View style={{backgroundColor:"#fff",marginLeft:3, borderRadius:15, borderLeftWidth:7,borderColor:"#007ec7",marginTop:10}}>
        <View style={{height:"42%"}}>
        <Card style={{paddingTop: 50, paddingLeft:-19,height:"240%"}}>


      {/* <View style={styles.container}>
        <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36,fontWeight:"bold" }]}>
          Account Number
        </Text>
      <Dropdown
        style={[styles.dropdown, isFocus && {color: '#000', borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        selectTextOnFocus={false}
        baseColor="rgba(255, 255, 255, 1)" //for initial text color
        search
        value={account}
        maxHeight={300}
        textColor="#000"
        itemTextStyle={styles.TextStyle}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Account' : '...'}
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValuea(item.value);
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
    </View> */}
         <View style={[styles.container,{marginTop:-20}]}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:36,fontWeight:"bold" }]}>
      Account Number
        </Text>
        <TextInput
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        value={account}
        onChangeText={text => setValuea(text)}
        selectTextOnFocus={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValuea(item.value);
          setIsFocus(false);
        }}
      />
      <AntDesign
            style={[styles.icon,{backgroundColor:"#007ec7",marginTop:-43,
            marginLeft:14,textAlign:"center", borderRadius:8,padding:6,width:30}]}
            color={isFocus ? '#fff' : '#fff'}
            background={"#007ec7"}
            name="user"
            size={15}
          />
    </View>

    <View style={[styles.container,{marginTop:30}]}>
      <Text style={[styles.label,{ color: '#aeaeae',marginLeft:35,marginTop:-4 ,fontWeight:"bold"}]}>
          Please Enter PAR
        </Text>
        
      <TextInput
        style={[styles.dropdown, isFocus && { borderColor: '#007ec7'}]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        value={valueb}
        selectTextOnFocus={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        searchPlaceholder="Search..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChangeText={text => setValueb(text)} 
        onChange={item => {
          setValueb(item.value);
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
            
              
    

              { isvisible && (<TouchableOpacity onPress={() => {trigger(valuec);}} >
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#fff",width:310,marginBottom:0,marginTop:20,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Print To PDF </Text>
              </Animatable.View>
              </TouchableOpacity>)}

              <View style={{flexDirection:"row",marginLeft:-8}}>
              <TouchableOpacity onPress={() => {Sendinglar()}} >
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:150,height:50,marginBottom:0,marginTop:20,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Submit Details </Text>
              </Animatable.View>
              </TouchableOpacity>
              
              { isshown && (<TouchableOpacity onPress={() => setComplianceModal(true)}>
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#007ec7",width:150,height:50,marginBottom:0,marginTop:20,borderColor:'#007ec7'}]}>
                  <Text style={{width:'100%',marginLeft: 10,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Use Offline </Text>
              </Animatable.View>
              </TouchableOpacity>)}

              </View>
        </Card>
        
          </View>  
          <ActionSheet 
            ref={actionSheet}
            title={"which do you wont ?"}
            options={optionArray}
            cancelButtonIndex={4}
            destructiveButtonIndex={1}
            onPress={(index) => {
              alert(optionArray[index]);
            }}
          />
      </View>
    </ImageBackground>
);
}
export default Capture

const styles = StyleSheet.create({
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
    marginLeft: 10,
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



contentContainer: {
  flex: 1,
  color:"#000",
},
input:{
    position:'relative',
    height:'100%',
    width:'90%',
    fontFamily:'OpenSans-Medium',
    paddingLeft:7,
    color:"#000"
},
// social_img:{
//     width:55,
//     height:55,
//     justifyContent:"center",
//     alignItems:"center"
// },
social_btn:{
    height:47,
    width:'100%',
    borderWidth:1,
    borderRadius:5,
    
    borderColor:'#fff',
    backgroundColor:"#fff",
    flexDirection:'row',
    alignItems:'center',
    marginLeft: 30,
    marginBottom:20
},
text:{
    color:"green",
    fontSize:21,
    textAlign:"center",
    marginTop:10
},
 container: {
    backgroundColor: 'white',
    padding: 16,
    
  },

  modalContainer:{
    flex:1,
    
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'rgba(0,0,0, .6)',
  },
  modalView:{
    flex:1,
    backgroundColor:"white",
    borderRadius:10,
    margin:20,
    padding:10,
    paddingBottom:40,
    alignItems:'center',
  },

  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },



  dropdown: {
    height: 60,
    borderColor: 'gray',
    backgroundColor:'#f6f6f6',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 17,
    paddingLeft:60,
    color:"#1b1b1b",
    // left:10,
    
  },
  icon: {
    
  },
  label: {
    position: 'absolute',
    backgroundColor: '#f6f6f6',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  social_btn:{
    height:47,
    borderWidth:1,
    borderRadius:10,
    borderColor:'#fff',
    backgroundColor:"#fff",
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginLeft: 30,
    marginBottom:20
},
  iconStyle: {
    width: 20,
    height: 20,
    color:"#fff",
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  title:{
    marginBottom:10,
    color:'#047d9a',
    fontWeight:'bold',
    textAlign:'center',
    fontSize:27,
  },
  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },



   container: {
    backgroundColor: 'white',
    padding: 16,
    
  },

  modalContainer:{
    flex:1,
    
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'rgba(0,0,0, .6)',
  },
  modalView:{
    flex:1,
    backgroundColor:"white",
    borderRadius:10,
    margin:20,
    padding:10,
    paddingBottom:40,
    alignItems:'center',
  },

  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },



  dropdown: {
    height: 60,
    borderColor: 'gray',
    backgroundColor:'#f6f6f6',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 17,
    paddingLeft:60,
    color:"#1b1b1b",
    // left:10,
    
  },
  icon: {
    
  },
  label: {
    position: 'absolute',
    backgroundColor: '#f6f6f6',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  social_btn:{
    height:47,
    borderWidth:1,
    borderRadius:10,
    borderColor:'#fff',
    backgroundColor:"#fff",
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginLeft: 30,
    marginBottom:20
},
  iconStyle: {
    width: 20,
    height: 20,
    color:"#fff",
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  title:{
    marginBottom:10,
    color:'#047d9a',
    fontWeight:'bold',
    textAlign:'center',
    fontSize:27,
  },
  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },


















  container: {
    backgroundColor: 'white',
    padding: 16,
  },

  modalContainer:{
    flex:1,
    
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'rgba(0,0,0, .6)',
  },
  modalView:{
    flex:1,
    backgroundColor:"white",
    borderRadius:10,
    margin:20,
    padding:10,
    paddingBottom:40,
    alignItems:'center',
  },

  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },



  dropdown: {
    height: 60,
    borderColor: 'gray',
    backgroundColor:'#f6f6f6',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 17,
    paddingLeft:60,
    color:"#1b1b1b",
    // left:10,
    
  },
  icon: {
    
  },
  label: {
    position: 'absolute',
    backgroundColor: '#f6f6f6',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  social_btn:{
    height:47,
    borderWidth:1,
    borderRadius:10,
    borderColor:'#fff',
    backgroundColor:"#fff",
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginLeft: 30,
    marginBottom:20
},
  iconStyle: {
    width: 20,
    height: 20,
    color:"#fff",
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  title:{
    marginBottom:10,
    color:'#047d9a',
    fontWeight:'bold',
    textAlign:'center',
    fontSize:27,
  },
  checkboxContainer:{
    flexDirection:'row',
    marginVertical:30,
    alignItems:'center',
  },
  checkbox:{
    width:30,
    height:30,
    marginRight:20,
  },
    continueButton:{
      marginTop:20,
      padding:20,
      borderRadius:18,
  },
});
