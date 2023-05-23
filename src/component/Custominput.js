import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import COLORS from '../const/color';
import Icon  from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput } from 'react-native-gesture-handler';

const CustomInput = ({
    label,
    iconName,
    error,
    password,
    validated,
    value,
    editable,
    changetext,
    onFocus = () => {},
    ...props
}) => 
{
    const [isFocused, setIsFocused] = React.useState(false);
    const [hidepassword, setHidePassword] = React.useState(password);
    console.log(validated);
    return (
    <View style={{marginBottom: 5}}>
        <Text style={style.label}>{label}</Text>
        <View style={[style.inputContainer, {borderColor:error?COLORS.red:isFocused?COLORS.projectblack:COLORS.light}]}>
        <Icon name={iconName} style={{fontSize: 22, color:COLORS.projectblack, marginRight: 10}}/>
        <TextInput 
        secureTextEntry={hidepassword}
        value={value}
        onChangeText={changetext}
        editable={editable}
        onFocus={() =>{
            onFocus();
            setIsFocused(true);
        }}
        onBlur={()=>{
            setIsFocused(false);
        }}
         style={{color: COLORS.projectblack, flex: 1}} {...props}/>
         {password &&  <Icon onPress={()=> setHidePassword(!hidepassword)} name={hidepassword?"eye-outline":"eye-off-outline"} style={{fontSize:22, color: COLORS.projectblack}}/> }
            {validated === true?<Icon name="check-bold" style={{fontSize: 22, color:COLORS.green, marginRight: 10}}/>:validated === false?<Icon name="close-thick" style={{fontSize: 22, color:COLORS.red, marginRight: 10}}/>:''}
        </View>
        {error && <Text style={{color: COLORS.red, fontSize:12, marginTop: 7}}>{error}</Text> }
        
    </View>
);
}
export default CustomInput;
const style = StyleSheet.create({
    label:{
        marginVertical: 5,
        fontSize: 14,
        color: COLORS.gray,
        fontSize: 14
    },
    inputContainer:{
         height: 45,
         backgroundColor: COLORS.light,
         flexDirection:'row',
         paddingHorizontal: 15,
         borderWidth: 0.5,
         alignItems: 'center'
    }
})