import { StyleSheet } from 'react-native'
import COLORS from '../../const/color';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
      },
      top: {
        position: 'relative',
        // backgroundColor: '#154478',
        // backgroundColor: '#5257F2',
        backgroundColor: COLORS.projectblack,
        paddingRight: 12.7,
        paddingLeft: 12.7,
        height: 250,
      },
      middle: {
        width: '100%',
        height: '100%',
        flex: 1,
        position: 'absolute',
        zIndex: 2,
        backgroundColor: 'transparent',
        paddingLeft: 26.3,
        paddingRight: 26.3,
      },
      bottom: {
        position: 'relative',
        height: '100%',
        paddingRight: 12.7,
        paddingLeft: 12.7,
        // backgroundColor: '#fff',
        backgroundColor: '#e6eaf3',
      },
      textContainer: {
        color: '#FCFDFF',
        fontFamily: 'GoogleSans-Bold',
        fontSize: 24,
        marginBottom: 20,
        position: 'relative',
        top: '15%',
        alignSelf: 'center',
      },
      formArea: {
        alignSelf: 'center',
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 5,
        top: '20%',
        paddingBottom: 40,

        borderColor:'#fff', // if you need 
        borderWidth:1,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowRadius: 10,
        shadowOpacity: 1,
        // paddingVertical: 45,
        // paddingHorizontal: 25,
        // marginVertical: 10,
      },
      shadowProp: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
      },
      signin: {
        top: 0,
        color: '#2D3057',
        marginTop: 20,
      },
      formItems: {
        marginTop: 15,
        borderBottomColor: '#2D3057',
        marginLeft:8,
        marginRight:8,
      },
      Input: {
        fontFamily: 'Poppins-Bold',
        fontSize: 12,
      },
      loginAs: {
        paddingLeft: 26.6,
        paddingRight: 26.6,
        display: 'flex',
        flexDirection: 'row',
        marginTop: 15,
        marginBottom: 20,
        alignItems: 'center',
        display:'flex',
        justifyContent:'space-between',
        
      },
      loginText: {
        color: '#2D3057',
        fontSize: 10,
        fontFamily: 'GoogleSans-Bold',
        fontWeight: 'bold',
      },
      iconText:{
        marginTop:7,
        alignItems: 'center',
        color:'green',
      },
      cboxText: {
        fontFamily: 'GoogleSans-Medium',
        fontSize: 15,
        marginTop:10,
        color:'black',
      },
      Button: {
        padding: 30.8,
        borderRadius: 4,
      },
      mainBtn: {
        backgroundColor: '#5257F2',
        // backgroundColor: '#1DDCAF',
      },
      btnText: {
        color: '#fff',
        fontFamily: 'GoogleSans-Medium',
        fontSize: 15,
      },
  });
export default styles;