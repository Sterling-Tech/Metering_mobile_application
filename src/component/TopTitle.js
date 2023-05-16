import React from 'react';
import { Text, StyleSheet} from 'react-native';
import COLORS from '../const/color';

const Toptitle = ({toptile, subtitle}) => (
    <>
    <Text style={styles.toptitle}>{toptile}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
    </>
);

export default Toptitle;
const styles = StyleSheet.create({
    
    toptitle: {
      textAlign: "center",
      color:COLORS.projectblack, 
      fontSize:25, 
      fontWeight:'bold',
      fontFamily: "Roboto-Medium"
      
      
    },
    subtitle: {
      textAlign: "center",
      color:COLORS.gray,
       fontSize:15, 
       fontWeight:'bold', 
       marginVertical: 10
      
      
    }
  });
  
