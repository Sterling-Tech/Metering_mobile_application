import React, {useEffect, useState} from 'react';
import { StyleSheet, Text, TouchableOpacity, View,Image,StatusBar, ScrollView,TextInput, ImageBackground,Modal, Alert, Platform,PermissionsAndroid,Button,SafeAreaView } from "react-native";
import Geolocation from '@react-native-community/geolocation';

const App = () => {
    const [ currentLongitude,setCurrentLongitude] = useState('...');
    const [ currentLatitude,setCurrentLatitude] = useState('...');
    const [ locationStatuse,setLocationStatuse] = useState('');

    useEffect(() =>{
        const requestLocationPermision = async () => {
            if (Platform.OS = 'ios') {
                getOneTimeLocation();
                subscribeLocationLocation();
            }else{
                try {
                    const granted = await PermissionsAndroid.request(
                        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                        {
                            title: 'Location Access Required',
                            massage: 'This App needs to Access your location',
                        },
                    );
                    if (granted === PermissionsAndroid.RESULTS.GRANTED){
                        getOneTimeLocation();
                        subscribeLocationLocation();
                    }else{
                        setLocationStatuse("Permission Denied");
                    }
                }catch (error){
                    alert(error)
                }
            }
        };
        requestLocationPermision();
        return () => {
            Geolocation.clearWatch(watchID);
        };
    }, []);

     const getOneTimeLocation = () => {
        setLocationStatuse('Getting Location ...');
        Geolocation.getCurrentPosition(
            (position) => {
                setLocationStatuse("You are Here");
                const currentLongitude = JSON.stringify(position.coords.longitude);
                    
                const currentLatitude = JSON.stringify(position.coords.latitude);

                setCurrentLongitude(currentLongitude);
                setCurrentLatitude(currentLatitude);
            },
            (error) => {
                setLocationStatuse(error.message);
            },
        )
     }
}