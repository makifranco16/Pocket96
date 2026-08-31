import { Text, TextProps, StyleSheet } from 'react-native';
import { colors } from '@/constants/theme';
export function PixelText({style,...props}:TextProps){return <Text {...props} style={[styles.text,style]}/>}
const styles=StyleSheet.create({text:{fontFamily:'PressStart2P_400Regular',fontSize:10,lineHeight:17,color:colors.lcdText}});
