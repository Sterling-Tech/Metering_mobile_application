import React from 'react';
import { Pressable, Image } from 'react-native';
import COLORS from '../const/color';

const CustomImageIcon = ({
    uri,otherstyles, onPress
}) => 
{
    
return (
    <Pressable onPress={onPress} style={[{alignItems:'center', padding: 2, borderRadius: 5, borderColor:COLORS.projectblack, backgroundColor: COLORS.gray},otherstyles]}>
    <Image source={uri.path} style={{height: 40, width:40}}/>
    </Pressable>
);
}

export default CustomImageIcon;
