import React, {useContext, useCallback, useRef, useState} from "react";
import { StyleSheet, Text, TouchableOpacity, View,Image,StatusBar, ScrollView,TextInput, ImageBackground } from "react-native";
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
import { actionSheetEventManager } from "react-native-actions-sheet/dist/src/eventmanager";

const Capture = ({navigation, route}) => {
  const [valuea, setValuea] = useState(null);
  const [valueb, setValueb] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [image, setImage] = useState();
  const [images, setImages] = useState('https://images.assetsdelivery.com/compings_v2/doublerdesign/doublerdesign2001/doublerdesign200101434.jpg');

  const larInfo = route.params['acc']
  
  // const account = []
  // return route.params['acc']?map(p => 
  //   {account.push({label: `${p.value}`, value: `${n.value}`})}
  // );

  const account = []
  larInfo?.map((n) => 
    {account.push({ label: `${n.value}`, value: `${n.value}`})}
  );

  // console.log(account)
  // const {userInfo} = useContext(AuthContext);
 



  // const {isLoading, account} = useContext(AuthContext);

  // const [flexDirection, setflexDirection] = useState("column");
  const data = account;
  // const datab = [
  //   { label: 'reconnection cost', value: '1' },
  //   { label: 'reconnection fee', value: '2' },
  //   { label: 'revenue loss', value: '3' },
  //   { label: 'administrative', value: '4' },
  // ];
  // const datac = [
  //   { label: 'Cash', value: '1' },
  //   { label: 'Direct payment', value: '2' },
  // ];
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

const sheetRef = useRef<BottomSheet>(null);

let snapPoints = ['33',];

const handleSnapPrees = useCallback((index) => {
  sheetRef.current?.snapToIndex(index);
  setIsOpen(true)
},[]);

return (
    <View style={{ padding: 9, flex: 1, backgroundColor:"#fff", borderLeftWidth:2,borderColor:"#007ec7" }}>
      <StatusBar barStyle="dark-content" height="4px" color="#fff" backgroundColor="#fff" />
    
      <Text style={{color:"#000",left:"34%",marginTop:9}}></Text>
      <View style={[styles.row,{marginTop:2}]}>
  
          <Card
            style={[
              styles.button,
              {height:250, padding: 90,borderWidth:1,
                  borderStyle: 'dotted',
                  // borderColor:'#000',
                  borderTopColor:'white',borderRadius: 1, backgroundColor:"#fff",justifyContent:"center",alignItems:"center"}
            ]}>
          <View
              style={
                
                {color:"#000",fontSize:20,}
              }
            >
          <TouchableOpacity onPress={handleSnapPrees(0)}>
            <View>
              <Animatable.Image animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}
                  source={{ uri: images }}
                  style={{
                    height: 240,
                    width: 360,
                    position: 'relative', 
                    top: 23,
                    left: 0,
                    
                  }}
                >
 
            </Animatable.Image>
            </View>
            </TouchableOpacity>
            </View>
            <Text
              style={[
                styles.buttonLabel,
                {color:"#007ec7",marginTop:30,fontWeight:"bold"}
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
              PAR NUMBER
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
            {route.params['lar']?.map((n) =>
              n.value
            )}          
          </Text>
              <Text
                style={[
                  styles.buttonLabel,
                  {color:"#000",marginTop:3,fontWeight:"bold"}
                ]}
              >
              LAR NUMBER
              </Text>
            </Card>
        </View>



      <View style={{backgroundColor:"#fff",marginLeft:3, borderRadius:15, borderLeftWidth:7,borderColor:"#007ec7",marginTop:10}}>
        <View style={{height:"42%"}}>
        <Card style={{paddingTop: 50, paddingLeft:-19,height:"255%"}}>
        <View style={styles.container}>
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
        baseColor="rgba(255, 255, 255, 1)" //for initial text color
        search
        value={valuea}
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
    </View>

    <View style={styles.container}>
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
            
              <TouchableOpacity onPress={()=>navigation.navigate("Webview")} >
              <Animatable.View animation={"pulse"}  easing="ease-in-out" iterationCount={"infinite"}  style={[styles.social_btn,{backgroundColor:"#fff",width:310,marginBottom:0,marginTop:30,borderColor:'#007ec7'}]}>
                  <Text style={{width:'80%',marginLeft: 40,textAlign:'center',fontSize:17,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Confirm Details </Text>
              </Animatable.View>
              </TouchableOpacity>
        </Card>
          
          </View>
      </View>

      <BottomSheet style={{border:3,borderColor:"#007ec7"}} ref={sheetRef} snapPoints={snapPoints} enablePanDownToClose={true} onClose={() => setIsOpen(false)}>
            <BottomSheetView style={[styles.contentContainer]}>
            {/* <Image style={styles.social_img} source={require('../../assets/images/check.png')} /> */}
                <Text style={styles.text}>You've Successfully Login</Text>
                <View style={{flexDirection:'column',alignItems:'center',width:'95%',marginTop:10,paddingLeft:-90}} >
                        <TouchableOpacity  onPress={takephotofromcamera} style={[styles.social_btn,{backgroundColor:"#fff",width:390,marginBottom:25,borderColor:'#007ec7'}]} >
                            <Text style={{width:'80%',marginLeft: 30,textAlign:'center',fontSize:18,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Take A Screen Shoot  </Text>
                        </TouchableOpacity>
                </View>
                <View style={{flexDirection:'column',alignItems:'center',width:'95%',marginTop:-10}} >
                        <TouchableOpacity  onPress={choosephotofromlibry} style={[styles.social_btn,{backgroundColor:"#007ec7",width:390,marginBottom:25,borderColor:'#007ec7'}]} >
                            <Text style={{width:'80%',marginLeft: 30,textAlign:'center',fontSize:18,fontFamily:'OpenSans-Medium',color:"#fff",fontWeight:"bold"}} >Select From Gallery  </Text>
                        </TouchableOpacity>
                </View>
                <View style={{flexDirection:'column',alignItems:'center',width:'95%',marginTop:-10}} >
                        <TouchableOpacity onPress={() => logout()}  style={[styles.social_btn,{backgroundColor:"#fff",width:390,marginBottom:25,borderColor:'#007ec7'}]} >
                            <Text style={{width:'80%',marginLeft: 30,textAlign:'center',fontSize:18,fontFamily:'OpenSans-Medium',color:"#007ec7",fontWeight:"bold"}} >Logout from Account  </Text>
                        </TouchableOpacity>
                </View>
            </BottomSheetView>
        </BottomSheet>
    </View>
);
}
export default Capture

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
});











{route.params['param']['name']}


















