import axios from 'axios';
import React, { Component, useState } from 'react';
import { Text, View,ActivityIndicator, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import {AuthContext} from '../constants/AuthContext'
import {ApiManager} from '../../component/Auth/url';
// import Spinner from 'react-native-loading-spinner-overlay';
import * as Animatable from 'react-native-animatable';
import { receipthtml } from './receipt';


 const Webview  = async ({navigation}) => {
    const [visible, setVisible] = useState(false)
    const height = Dimensions.get("screen").height;
    const width = Dimensions.get("screen").width;

    return(
     <>
        {/* <WebView 
            originWhitelist={['*']}
            onLoadStart={()=> setVisible(true)}
            onLoadEnd={()=> setVisible(false)}
            
            source={{ html: receipthtml() }}
        /> */}
        
         {visible && (
                <ActivityIndicator
                    color={"green"}
                    style={{
                        position:"absolute",
                        top:height / 2,
                        left:width / 2.1,
                    }}
                    size={"large"}
                />
        )} 
    </>
    );
}
export default Webview;
