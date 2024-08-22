

import { StyleSheet} from 'react-native'

export const styles = StyleSheet.create({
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
    social_img:{
      width:25,
      height:25,
      marginLeft:15
  }
  
  });