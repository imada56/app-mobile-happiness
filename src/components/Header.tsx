import React, { useState, useRef } from "react";
import { View, Text,Image, TouchableOpacity, StyleSheet, Animated, Dimensions } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';


const { width } = Dimensions.get("window");
export default function Header() {
     const [open, setOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(width)).current; // menu commence hors écran (à droite)

  const toggleMenu = () => {
    if (open) {
      // fermer
      Animated.timing(slideAnim, {
        toValue: width, // glisse vers la droite
        duration: 300,
        useNativeDriver: true,
      }).start(() => setOpen(false));
    } else {
      // ouvrir
      setOpen(true);
      Animated.timing(slideAnim, {
        toValue: 0, // glisse vers l’écran
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };
  return (
    <View style={Styles.container}>
      <Image 
        source={require('../assetes/images/ProfilCompts.png')} 
        style={{ width: 50, height: 50 }} 
      />
      <Text style={Styles.text}>My App</Text>
        <Image 
        source={require('../assetes/images/ProfilCompts.png')} 
        style={{ width: 50, height: 50 }} 
      /> 
      

    </View>
  )
}
  const Styles = StyleSheet.create({
    container: {

    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    paddingHorizontal:12,
    paddingVertical:7,
    backgroundColor: "#fff",
    // padding: 16,
  },
  text:{
    color:'#954141ff',
    fontSize:30,
     fontFamily: 'serif'
  },
    sideMenu: {
    position: "absolute",
    top: 0,
    right: 0,
    height: "100%",
   // width: width * 0.7, // 70% de la largeur
    backgroundColor: "#f0f0f0",
    padding: 20,
    elevation: 10,
  },
    menuItem: {
    fontSize: 18,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },

  })