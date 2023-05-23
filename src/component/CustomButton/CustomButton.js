import * as React from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';
import COLORS from '../../const/color';



const CustomButton = ({onPress, text, type='PRIMARY', bgColor, fgColor}) => {
  return (
    <Pressable onPress={onPress} style={[styles.container, styles[`container_${type}`], bgColor?{backgroundColor:bgColor}:{}]}>
      <Text style={[styles.text, styles[`text_${type}`],fgColor? {color:fgColor}:{}]}>{text}</Text>
    </Pressable>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  container: {
    
    width: '100%',
    padding: 15,
    marginVertical:5,
    alignItems: 'center',
    borderRadius: 5
  },
  container_PRIMARY: {
    backgroundColor: '#3B71F3',

  },
  container_SECONDARY:{
    borderColor: COLORS.projectblack, 
    borderWidth: 2
  },
  container_TERTIARY:{},
  text:{
    fontWeight: 'bold',
    color: COLORS.white
  },
  text_TERTIARY:{
    color: COLORS.gray
  },
  text_SECONDARY:{
    color: COLORS.projectblack
  }
});
